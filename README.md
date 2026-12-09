# EduMate

EduMate là ứng dụng web hỗ trợ sinh viên quản lý môn học, thời khóa biểu, bài tập/kỳ thi và trao đổi hỏi đáp với giảng viên.

**Dùng thử trực tuyến:** https://project-se-yafn.onrender.com

> Public web có thể cần vài giây khởi động lần đầu nếu dịch vụ đang ở trạng thái sleep.

## Tính năng

### Sinh viên
- Đăng ký và hủy đăng ký môn học.
- Xem lịch học theo tuần.
- Xem bài tập và kỳ thi theo trạng thái: quá hạn, hôm nay, sắp đến hạn hoặc sắp tới.
- Đánh dấu bài tập/kỳ thi đã hoàn thành.
- Đặt câu hỏi trong các môn đã đăng ký.
- Xem câu trả lời của giảng viên hoặc sinh viên khác.

### Giảng viên
- Tạo môn học mới.
- Nhận hoặc thôi phụ trách môn học của giảng viên khác.
- Thêm hoặc xóa buổi học.
- Thêm hoặc xóa bài tập và kỳ thi.
- Xem và trả lời câu hỏi của sinh viên trong môn mình phụ trách.
- Quản lý lịch dạy mà không để trùng giờ.

## Quy tắc quan trọng

- Hai buổi học trùng giờ nếu cùng thứ và khoảng thời gian giao nhau.
- Hai buổi liền kề, ví dụ buổi trước kết thúc 09:30 và buổi sau bắt đầu 09:30, không bị coi là trùng.
- Sinh viên không thể đăng ký hai môn có buổi học trùng giờ.
- Giảng viên không thể thêm buổi dạy trùng lịch hoặc nhận phụ trách môn có lịch trùng.
- Một môn có thể có nhiều giảng viên phụ trách.
- Thời gian của hệ thống sử dụng múi giờ Việt Nam (UTC+7).

## Tài khoản mẫu

Nếu trang public hoặc môi trường local đã được nạp dữ liệu mẫu, có thể dùng:

| Vai trò | Email | Mật khẩu |
|---|---|---|
| Giảng viên | `gv@edumate.test` | `123456` |
| Sinh viên | `sv@edumate.test` | `123456` |

Tài khoản này chủ yếu dùng để kiểm thử và demo. Nếu triển khai công khai, nên đổi mật khẩu hoặc không giữ tài khoản demo.

## Hướng dẫn sử dụng

### Trải nghiệm với vai trò sinh viên

1. Mở https://project-se-yafn.onrender.com.
2. Chọn **Đăng nhập**, nhập tài khoản sinh viên.
3. Mở tab **Môn học** và đăng ký môn.
4. Mở tab **Thời khóa biểu** để xem các buổi học theo tuần.
5. Mở tab **Bài tập** để xem deadline và đánh dấu công việc đã hoàn thành.
6. Mở tab **Hỏi đáp** để đặt câu hỏi và xem câu trả lời.

### Trải nghiệm với vai trò giảng viên

1. Đăng nhập bằng tài khoản giảng viên.
2. Tạo môn học bằng **Mã môn** và **Tên môn**.
3. Thêm buổi học, bài tập hoặc kỳ thi cho môn do mình phụ trách.
4. Có thể chọn **Nhận phụ trách** ở môn của giảng viên khác nếu lịch dạy không trùng.
5. Mở tab **Hỏi đáp** để xem và trả lời câu hỏi của sinh viên.

## Công nghệ sử dụng

- Giao diện: HTML, CSS và JavaScript.
- Backend: Python Flask.
- Đăng nhập: Firebase Authentication.
- Dữ liệu: Google Cloud Firestore.
- Deploy: Render.

Luồng đăng nhập:

```text
Người dùng nhập email/mật khẩu
        ↓
Firebase Authentication xác thực
        ↓
Trình duyệt gửi Firebase ID token đến Flask
        ↓
Flask xác minh token và lưu phiên đăng nhập bằng cookie
```

## Cấu trúc mã nguồn

```text
Project_SE/
├── README.md
├── src/
│   ├── app.py                 # Flask API và logic nghiệp vụ
│   ├── store.py               # Lớp truy cập Firestore/MemoryStore
│   ├── static/
│   │   └── index.html         # Giao diện web
│   ├── seed.py                # Tạo tài khoản và dữ liệu demo
│   ├── load_sample.py         # Nạp dữ liệu môn học mẫu
│   ├── sample_data.json       # Dữ liệu mẫu
│   ├── test_app.py            # Unit và API tests
│   └── requirements.txt       # Thư viện Python
└── docs/
    ├── desgin/                # C4, ERD, UML và mockup
    └── test/                  # Test plan và evidence
```

## Chạy EduMate trên máy local

Yêu cầu: Python 3.10 trở lên.

### 1. Cài thư viện

Từ thư mục `Project_SE/src`:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Cấu hình Firebase

EduMate cần Firebase Authentication và Cloud Firestore thuộc cùng một Firebase project.

1. Bật **Email/Password** trong Firebase Authentication.
2. Tạo Firestore database.
3. Thêm một Web app trong Firebase và lấy `apiKey`, `projectId`, `authDomain` và `appId`.
4. Tạo Service Account key cho Firestore.
5. Sao chép `.env.example` thành `.env` và điền thông tin cấu hình.
6. Không commit file `.env` hoặc file khóa JSON.

Các biến cấu hình chính:

| Biến | Ý nghĩa |
|---|---|
| `SECRET_KEY` | Khóa bí mật để ký cookie phiên Flask |
| `FIREBASE_API_KEY` | API key của Firebase Web app |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_AUTH_DOMAIN` | Domain xác thực Firebase |
| `FIREBASE_APP_ID` | Firebase Web app ID |
| `FIREBASE_CREDENTIALS` | Đường dẫn service account JSON khi chạy local |
| `FIREBASE_CREDENTIALS_JSON` | Nội dung service account JSON khi deploy |
| `EDUMATE_STORE` | `firestore` cho dữ liệu thật hoặc `memory` cho test |

Tạo `SECRET_KEY` mới:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

### 3. Nạp dữ liệu và chạy

```bash
python seed.py
python load_sample.py
python app.py
```

Mở http://127.0.0.1:5000.

Để chạy thử bằng dữ liệu lưu trong RAM:

```bash
set EDUMATE_STORE=memory
python app.py
```

Dữ liệu RAM sẽ mất khi server dừng; đăng nhập vẫn cần Firebase Authentication.

## Kiểm thử

Chạy bộ unit/API test bằng dữ liệu RAM:

```bash
python -m unittest discover -p "test_*.py" -v
```

Bộ test hiện kiểm tra:

- Trùng lịch và xếp thời khóa biểu.
- Phân loại và sắp xếp deadline.
- Đăng ký môn, hủy đăng ký và trùng lịch.
- Đăng nhập, đăng xuất và tạo hồ sơ cho tài khoản chưa có profile.
- Quyền giảng viên/sinh viên.
- Nhận phụ trách môn.
- Hỏi đáp.
- Xác minh Firebase ID token.

## Deploy

Phiên bản public đang dùng Render:

https://project-se-yafn.onrender.com

Khi deploy một bản mới:

1. Đặt `SECRET_KEY` mạnh.
2. Truyền `FIREBASE_CREDENTIALS_JSON` thay cho file service account local.
3. Đặt `EDUMATE_STORE=firestore` và không bật `FLASK_DEBUG`.
4. Thêm hostname Render vào Firebase Authorized domains.
5. Chạy bằng Gunicorn:

```bash
gunicorn app:app
```

Render có thể sleep khi không có người truy cập; lần truy cập đầu tiên sau thời gian sleep có thể mất vài giây.

## Giới hạn hiện tại

- Chưa xác minh email và chưa có tính năng quên mật khẩu.
- Người đăng ký có thể tự chọn vai trò giảng viên; production nên dùng mã mời hoặc duyệt tài khoản.
- Chưa có nhắc deadline, dashboard, đính kèm file và công thức LaTeX.
- Chưa có cảnh báo khi giảng viên thay đổi lịch làm phát sinh trùng lịch mới cho sinh viên.

## Nhóm thực hiện

Nhóm **SEEKers**:

- Lê Kiến Quốc – Developer
- Nguyễn Xuân Quyên – BA
- Nguyễn Hoàng Bảo Khánh – Designer
- Lương Duy Phước – Tester
