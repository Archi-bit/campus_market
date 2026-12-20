import threading

from django.conf import settings
from django.core.mail import EmailMultiAlternatives


def _send_async(msg: EmailMultiAlternatives) -> None:
    try:
        msg.send(fail_silently=True)
    except Exception:
        pass


def send_verification_otp_email(recipient_email: str, otp_code: str) -> None:
    """
    Send a clean bilingual (RU/EN) 6-digit student verification code email.
    Uses free Django SMTP (Gmail App Password or Brevo Free) in prod, ConsoleBackend locally.
    """
    subject = f"Campus Market — Код подтверждения / Verification code: {otp_code}"
    text_body = (
        f"Ваш 6-значный код подтверждения студенческой почты в Campus Market: {otp_code}\n"
        f"Код действует 10 минут. Никому не сообщайте этот код.\n\n"
        f"---\n"
        f"Your 6-digit Campus Market student verification code is: {otp_code}\n"
        f"This code expires in 10 minutes. If you did not request it, ignore this email.\n"
        f"Support: {settings.SUPPORT_PHONE} ({settings.SUPPORT_WHATSAPP_URL})"
    )
    html_body = f"""<!doctype html>
<html lang="ru">
<body style="margin:0;padding:24px;background:#f7f7f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111315;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e4e4df;border-radius:16px;overflow:hidden;">
    <tr>
      <td style="background:#111315;padding:20px 24px;color:#ffffff;">
        <div style="font-size:18px;font-weight:700;letter-spacing:-0.02em;">Campus Market</div>
        <div style="font-size:12px;color:#9ca3af;margin-top:2px;">Bishkek Universities · Buy · Sell · Swap</div>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 24px;">
        <h1 style="margin:0 0 10px;font-size:20px;color:#111315;">Подтверждение почты студента</h1>
        <p style="margin:0 0 20px;font-size:14px;line-height:1.5;color:#4b5563;">
          Введите этот 6-значный код в Campus Market, чтобы получить статус <strong>Подтверждённый студент</strong>. Код действует 10 минут.
        </p>
        <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;padding:18px;text-align:center;margin:0 0 20px;">
          <span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:32px;font-weight:700;letter-spacing:0.22em;color:#065f46;">{otp_code}</span>
        </div>
        <p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:#6b7280;">
          <strong>EN:</strong> Enter this 6-digit code in Campus Market to activate your Verified Student badge. Valid for 10 minutes.
        </p>
        <p style="margin:0;font-size:12px;color:#9ca3af;">
          Если вы не запрашивали код, просто проигнорируйте это письмо.<br/>
          Поддержка: {settings.SUPPORT_PHONE}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>"""

    msg = EmailMultiAlternatives(
        subject=subject,
        body=text_body,
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[recipient_email],
    )
    msg.attach_alternative(html_body, "text/html")
    if getattr(settings, "RUNNING_TESTS", False) or settings.EMAIL_BACKEND.endswith("console.EmailBackend"):
        msg.send(fail_silently=True)
    else:
        threading.Thread(target=_send_async, args=(msg,), daemon=True).start()
