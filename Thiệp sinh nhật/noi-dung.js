/* ============================================================
   SỬA NỘI DUNG THIỆP Ở FILE NÀY
   Sửa chữ nằm giữa hai dấu ` ` rồi lưu (Ctrl + S), tải lại trang là thấy.
   ============================================================ */

const NOI_DUNG = {
  // Tên hiện trên tab trình duyệt
  tieuDeTrang: `Chúc mừng sinh nhật Như Quìn`,

  // Tấm thiệp trượt ra khỏi phong bì
  thiepDong1: `Happy Birthday`,
  thiepDong2: `Như Quìn vk iu`,

  // Dòng đầu lá thư (chữ đậm)
  thuMoDau: `Gửi Như Quìn - vk iu 💗`,

  // Các đoạn của lá thư. Thêm đoạn mới: thêm một dòng `...`, vào danh sách.
  thuCacDoan: [
    `Happy birthday vk iuuuu 🎂✨ Vậy là bà xã lại thêm một tuổi mới rồi nha. Chúc bà xã tuổi mới lúc nào cũng xinh, vui vẻ, nhiều tiền, nhiều may mắn và đặc biệt là luôn được yêu thương thật nhiều. Mong những điều bà xã mong muốn đều sẽ thành hiện thực, chuyện buồn thì cho qua, chuyện vui thì nhớ giữ lại thật lâu nhaaa.`,
    `Cảm ơn bà xã vì đã luôn là một người thật đặc biệt và cùng nhau tạo nên thật nhiều kỷ niệm đáng nhớ. Tuổi mới cứ vô tư, cứ vui, cứ làm những điều mình thích và đừng tự tạo áp lực cho bản thân quá nhé.`,
  ],

  // Đoạn cuối lá thư (chữ đậm)
  thuKet: `Chúc vk iu sinh nhật vui vẻ, tuổi mới thật rực rỡ, hạnh phúc và ngày càng xinh đẹp hơn nhaaa! 🥳💐 Thương bà xã nhiều nhiều!`,

  // Ảnh polaroid: chép ảnh vào thư mục "anh", đặt tên anh-1.jpg là tự hiện.
  // Có nhiều ảnh thì thêm vào đây, ví dụ: ["anh/anh-1.jpg", "anh/anh-2.jpg"]
  // Chạm vào ảnh trên thiệp để xem lớn và chuyển ảnh.
  anh: ["anh/anh-1.jpg"],

  // Dòng chữ nhỏ dưới ảnh
  chuDuoiAnh: `24.12.2002 ♡`,

  // Nhạc nền: chép đè file nhac/nhac.mp3 bằng bài khác, giữ nguyên tên.
  nhac: "nhac/nhac.mp3",
};
