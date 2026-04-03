# Hướng Dẫn Kết Nối RSVP Form với Google Sheets

## Bước 1: Mở Google Sheets

Mở Google Sheet của bạn:
https://docs.google.com/spreadsheets/d/16PjapoU1NyO6EmfUI-tSQI21XrRxQUPWUhFO0Nxw5Ak/edit

## Bước 2: Tạo Google Apps Script

1. Trong Google Sheets, vào menu **Mở rộng (Extensions)** → **Apps Script**
2. Một tab mới sẽ mở ra, xóa code mặc định

## Bước 3: Paste Code

Paste đoạn code sau vào file `Code.gs`:

```javascript
const SPREADSHEET_ID = '16PjapoU1NyO6EmfUI-tSQI21XrRxQUPWUhFO0Nxw5Ak';

function doPost(e) {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
  const { fullName, phone, email, attendance, guests, message, submittedAt } = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    fullName || '',
    phone || '',
    email || '',
    attendance || '',
    guests || '',
    message || '',
    submittedAt || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'success' })))
    .setMimeType(ContentService.MimeType.JSON);
}

function setupHeaders() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
  const headers = ['Timestamp', 'Họ và tên', 'Số điện thoại', 'Email', 'Tham dự?', 'Số khách', 'Lời chúc', 'Thời gian gửi'];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  sheet.getRange(1, 1, 1, headers.length).setBackground('#C9A96E');
  sheet.getRange(1, 1, 1, headers.length).setFontColor('#FFFFFF');
  SpreadsheetApp.flush();
}
```

## Bước 4: Thiết lập Header cho Sheet

1. Quay lại Google Sheet
2. Thêm header ở **hàng 1** (ô A1):
   - A1: `Timestamp`
   - B1: `Họ và tên`
   - C1: `Số điện thoại`
   - D1: `Email`
   - E1: `Tham dự?`
   - F1: `Số khách`
   - G1: `Lời chúc`
   - H1: `Thời gian gửi`

## Bước 5: Deploy as Web App

1. Quay lại Apps Script
2. Click **Deploy** → **New deployment**
3. Click **Select type** → **Web app**
4. Điền thông tin:
   - **Description**: `Wedding RSVP Form`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Click **Deploy**
6. **Copy URL** của Web App (dạng: `https://script.google.com/macros/s/AKfycb.../exec`)

## Bước 6: Update main.js

1. Mở file `main.js` trong project
2. Thay URL ở dòng đầu tiên bằng URL Web App của bạn:

```javascript
const SHEET_URL = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';
```

## Bước 7: Test

1. Mở website
2. Điền form RSVP
3. Kiểm tra Google Sheet — dữ liệu sẽ xuất hiện!

---

## Lưu ý quan trọng

- **Mỗi lần sửa code** trong Apps Script → phải **Deploy lại** và lấy URL mới
- Nếu dùng `mode: 'no-cors'`, form sẽ gửi thành công nhưng không nhận được response từ server (đây là giới hạn của CORS)
- Dữ liệu sẽ được ghi vào **sheet đang active** (tab đang mở)
