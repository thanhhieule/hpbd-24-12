/* ============================================================
   SỬA NỘI DUNG THIỆP Ở FILE NÀY
   Sửa chữ nằm giữa hai dấu ` ` rồi lưu (Ctrl + S), tải lại trang là thấy.
   ============================================================ */

const NOI_DUNG = {
  // Tên hiện trên tab trình duyệt
  tieuDeTrang: `Chúc mừng sinh nhật Như Quìn`,

  // Tấm thiệp trượt ra khỏi phong bì
  thiepDong1: `Happy Birthday`,
  thiepDong2: `Như Quìn`,

  // Dòng đầu lá thư (chữ đậm)
  thuMoDau: `Gửi vk iu ❤️`,

  // Các đoạn của lá thư. Thêm đoạn mới: thêm một dòng `...`, vào danh sách.
  // Muốn in đậm một phần thì đặt giữa hai cặp dấu sao: **chữ đậm**
  thuCacDoan: [
    `Có lẽ vì hạnh phúc vốn không có hình dạng nên ông trời mới đưa em đến bên anh, để anh cảm nhận thế nào là trọn vẹn.`,
    `Chúc em có một ngày thật vui vẻ, ấm áp và nhẹ nhàng. Anh mong tuổi mới sẽ mang đến cho em nhiều điều tốt đẹp, từ công việc, cuộc sống cho đến những ước mơ mà em đang theo đuổi. Mong em luôn vững vàng và cũng **đừng quên dành thời gian để nghỉ ngơi, thư giãn một chút nhé.**`,
    `Anh hy vọng tuổi mới của em sẽ ít áp lực hơn, ít mệt mỏi hơn. Em xứng đáng với những điều tốt đẹp nhất.`,
    `Cảm ơn em vì đã xuất hiện trong cuộc sống của anh.`,
  ],

  // Đoạn cuối lá thư (chữ đậm)
  thuKet: `Anh yêu em nhìuuu.. 520 ❤️`,

  // Ảnh polaroid: chép ảnh vào thư mục "anh", đặt tên anh-1.jpg là tự hiện.
  // Có nhiều ảnh thì thêm vào đây, ví dụ: ["anh/anh-1.jpg", "anh/anh-2.jpg"]
  // Chạm vào ảnh trên thiệp để xem lớn và chuyển ảnh.
  anh: ["anh/anh-1.jpg", "anh/anh-2.jpg", "anh/anh-3.jpg"],

  // Dòng chữ nhỏ dưới ảnh
  chuDuoiAnh: `24.12.2002 ♡`,

  // Nhạc nền: chép đè file nhac/nhac.mp3 bằng bài khác, giữ nguyên tên.
  nhac: "nhac/nhac.mp3",
};
