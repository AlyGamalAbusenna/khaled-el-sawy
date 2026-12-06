import {InterviewRequest, TalentSubmissionReceipt} from '../types';

const DEFAULT_RECIPIENT_EMAIL = 'alygamal.hai@gmail.com';
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
  'image/webp',
]);
const ALLOWED_EXTENSIONS = /\.(pdf|docx?|jpe?g|png|webp)$/i;

export function getRecipientEmail(): string {
  const configured = import.meta.env.VITE_FORM_RECIPIENT_EMAIL?.trim();
  return configured || DEFAULT_RECIPIENT_EMAIL;
}

export function getWebhookUrl(): string {
  return import.meta.env.VITE_SUBMISSIONS_WEBHOOK_URL?.trim() || '';
}

export function isValidHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

export function validateAttachmentFile(
  file: File,
  isEn: boolean,
): string | null {
  if (file.size > MAX_ATTACHMENT_BYTES) {
    return isEn
      ? 'Attachment must be 5 MB or smaller.'
      : 'حجم الملف المرفق يجب ألا يتجاوز 5 ميجابايت.';
  }
  const typeAllowed =
    (file.type && ALLOWED_MIME_TYPES.has(file.type)) ||
    ALLOWED_EXTENSIONS.test(file.name);
  if (!typeAllowed) {
    return isEn
      ? 'Unsupported file type. Allowed: PDF, DOC, DOCX, JPG, PNG, WEBP.'
      : 'نوع الملف غير مدعوم. الأنواع المسموحة: PDF, DOC, DOCX, JPG, PNG, WEBP.';
  }
  return null;
}

export interface SubmissionResult {
  ok: boolean;
  errorMessage?: string;
}

async function sendToFormSubmit(
  formData: FormData,
  isEn: boolean,
): Promise<SubmissionResult> {
  const recipient = getRecipientEmail();
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
      },
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      ok?: boolean;
      message?: string;
    } | null;

    const succeeded =
      response.ok &&
      (data?.success === true || data?.success === 'true' || data?.ok === true);

    if (succeeded) {
      return {ok: true};
    }

    return {
      ok: false,
      errorMessage:
        data?.message ||
        (isEn
          ? 'Could not deliver your submission right now. Please try again in a moment.'
          : 'تعذر إرسال الطلب حالياً. يرجى المحاولة مرة أخرى بعد لحظات.'),
    };
  } catch {
    return {
      ok: false,
      errorMessage: isEn
        ? 'Network error while sending your form. Please check your connection and try again.'
        : 'حدث خطأ في الاتصال أثناء إرسال الاستمارة. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.',
    };
  }
}

async function mirrorToWebhook(payload: Record<string, unknown>): Promise<void> {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify(payload),
    });
  } catch {
    // Secondary sheet mirror should never block primary email delivery
  }
}

export async function submitTalentForm(
  submission: TalentSubmissionReceipt,
  attachmentFile: File | null,
  isEn: boolean,
): Promise<SubmissionResult> {
  const formData = new FormData();
  formData.append(
    '_subject',
    `[تقديم موهبة] ${submission.fullName} — ${submission.category} (${submission.referenceCode})`,
  );
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');
  formData.append('_honey', '');
  if (isValidEmail(submission.contact)) {
    formData.append('_replyto', submission.contact);
  }

  formData.append('Form Type / نوع الاستمارة', 'تقديم موهبة (Talent Submission)');
  formData.append('Reference Code / رقم المتابعة', submission.referenceCode);
  formData.append('Full Name / الاسم الكامل', submission.fullName);
  formData.append('Gender / النوع', submission.gender);
  formData.append('Age / العمر', String(submission.age));
  formData.append('Governorate / المحافظة', submission.city);
  formData.append('Contact / التواصل', submission.contact);
  formData.append('Category / مجال الموهبة', submission.category);
  formData.append('Audition Video Link / رابط فيديو الأداء', submission.auditionLink);
  formData.append('Artistic Bio / النبذة الفنية', submission.bio);
  formData.append('Submitted At / تاريخ الإرسال', submission.submittedAt);

  if (attachmentFile) {
    formData.append('attachment', attachmentFile, attachmentFile.name);
  }

  const [emailResult] = await Promise.all([
    sendToFormSubmit(formData, isEn),
    mirrorToWebhook({
      sheet: 'Talents',
      ...submission,
    }),
  ]);

  return emailResult;
}

export async function submitInterviewForm(
  request: InterviewRequest,
  isEn: boolean,
): Promise<SubmissionResult> {
  const formData = new FormData();
  formData.append(
    '_subject',
    `[طلب مقابلة] ${request.organization} — ${request.requestType} (${request.trackingNumber})`,
  );
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');
  formData.append('_honey', '');
  if (isValidEmail(request.email)) {
    formData.append('_replyto', request.email);
  }

  formData.append('Form Type / نوع الاستمارة', 'طلب مقابلة رسمية (Interview Request)');
  formData.append('Tracking Number / رقم التتبع', request.trackingNumber);
  formData.append('Request Type / نوع الطلب', request.requestType);
  formData.append('Organization / الجهة أو الشركة', request.organization);
  formData.append('Contact Person / اسم المسؤول', request.contactPerson);
  formData.append('Email / البريد الإلكتروني', request.email);
  formData.append('Phone / رقم الهاتف', request.phone || '—');
  formData.append('Proposed Date / التاريخ المقترح', request.proposedDate || '—');
  formData.append('Topics / المحاور والتفاصيل', request.topics || '—');
  formData.append('Submitted At / تاريخ الإرسال', request.submittedAt);

  const [emailResult] = await Promise.all([
    sendToFormSubmit(formData, isEn),
    mirrorToWebhook({
      sheet: 'Interviews',
      ...request,
    }),
  ]);

  return emailResult;
}
