import nodemailer from 'nodemailer';

let transporter = null;

function getTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host:   process.env.SMTP_HOST,
      port:   Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
}

export async function notifyManager(application) {
  const t = getTransporter();
  if (!t || !process.env.MANAGER_EMAIL) return;

  const { id, name, phone, requestType, bikeName, createdAt } = application;
  const date = new Date(createdAt).toLocaleString('ru-RU', {
    timeZone: 'Europe/Moscow',
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  await t.sendMail({
    from:    `"MOTO PRIME" <${process.env.SMTP_USER}>`,
    to:      process.env.MANAGER_EMAIL,
    subject: `[MOTO PRIME] Заявка #${id} — ${name}`,
    html: `
<!DOCTYPE html>
<html lang="ru">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif">
  <div style="max-width:560px;margin:32px auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.1)">
    <div style="background:#E8470C;padding:24px 32px">
      <h1 style="margin:0;color:#fff;font-size:22px;letter-spacing:1px">MOTO PRIME</h1>
      <p style="margin:4px 0 0;color:rgba(255,255,255,.8);font-size:13px">Новая заявка с сайта</p>
    </div>
    <div style="padding:32px">
      <table style="width:100%;border-collapse:collapse">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eee;color:#888;font-size:13px;width:40%">Номер заявки</td>
          <td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:700;color:#E8470C">#${id}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Клиент</td>
          <td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:600">${name}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Телефон</td>
          <td style="padding:10px 0;border-bottom:1px solid #eee">
            <a href="tel:${phone}" style="color:#E8470C;text-decoration:none;font-weight:600">${phone}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Тип обращения</td>
          <td style="padding:10px 0;border-bottom:1px solid #eee">${requestType}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eee;color:#888;font-size:13px">Мотоцикл</td>
          <td style="padding:10px 0;border-bottom:1px solid #eee">${bikeName || 'не указан'}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#888;font-size:13px">Дата</td>
          <td style="padding:10px 0;color:#555">${date}</td>
        </tr>
      </table>
      <div style="margin-top:24px;text-align:center">
        <a href="tel:${phone}" style="display:inline-block;background:#E8470C;color:#fff;text-decoration:none;padding:12px 32px;border-radius:6px;font-weight:700;font-size:15px">Позвонить клиенту</a>
      </div>
    </div>
    <div style="padding:16px 32px;background:#f9f9f9;text-align:center;color:#aaa;font-size:12px">
      MOTO PRIME — официальный дилер мотоциклов
    </div>
  </div>
</body>
</html>`,
  });
}
