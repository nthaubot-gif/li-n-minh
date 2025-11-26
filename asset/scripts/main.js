// asset/scripts/main.js

document.addEventListener("DOMContentLoaded", function() {
    
    // Lấy tất cả các section (Phá hủy căn cứ, Dọn đường, Chọn đường...)
    const allSections = document.querySelectorAll('.phahuycancu');

    allSections.forEach(section => {
        
        // ==========================================
        // PHẦN 1: XỬ LÝ TAB (CLICK ĐỔI ẢNH/CHỮ)
        // ==========================================

        // 1. Lấy danh sách các phần tử con theo thứ tự
        // querySelectorAll sẽ trả về một mảng các phần tử
        const buttons = section.querySelectorAll('.chon-logo .khung-logo');
        const images = section.querySelectorAll('.nhachinh > div');     // Lấy tất cả thẻ div con trực tiếp của .nhachinh
        const texts = section.querySelectorAll('.khung-mota-chitiet > div'); // Lấy tất cả thẻ div con trực tiếp của .khung-mota-chitiet

        // 2. Hàm ẩn tất cả (Reset)
        function hideAll() {
            // Bỏ active ở nút
            buttons.forEach(btn => btn.classList.remove('active'));
            
            // Ẩn ảnh
            images.forEach(img => {
                img.style.opacity = '0';
                img.style.zIndex = '1';
            });

            // Ẩn chữ
            texts.forEach(txt => {
                txt.style.opacity = '0';
                txt.style.zIndex = '1';
            });
        }

        // 3. Gán sự kiện click cho từng nút
        buttons.forEach((btn, index) => {
            btn.addEventListener('click', function() {
                hideAll(); // Reset trước
                
                // Active nút được bấm
                this.classList.add('active');

                // Hiện ảnh tương ứng với thứ tự nút (index)
                if (images[index]) {
                    images[index].style.opacity = '1';
                    images[index].style.zIndex = '2';
                }

                // Hiện chữ tương ứng với thứ tự nút (index)
                if (texts[index]) {
                    texts[index].style.opacity = '1';
                    texts[index].style.zIndex = '2';
                }
            });
        });

        // 4. Mặc định kích hoạt nút đầu tiên (Top / Nhà chính bạn)
        if (buttons.length > 0) {
            buttons[0].click();
        }


        // ==========================================
        // PHẦN 2: XỬ LÝ KÉO THẢ (DRAG) CHO THANH LOGO
        // ==========================================
        const chonLogo = section.querySelector('.chon-logo'); 
        
        if (chonLogo) {
            let dang_keo = false;
            let diem_bat_dau = 0;
            let vi_tri_hien_tai = 0;

            // Mouse Down
            chonLogo.addEventListener("mousedown", (e) => {
                dang_keo = true;
                diem_bat_dau = e.clientX - vi_tri_hien_tai;
                chonLogo.style.transition = "none"; 
                chonLogo.style.cursor = "grabbing"; 
            });

            // Mouse Move (Gán vào window để kéo mượt hơn)
            window.addEventListener("mousemove", (e) => {
                if (!dang_keo) return;
                vi_tri_hien_tai = e.clientX - diem_bat_dau;

                // Giới hạn kéo (Cho phép kéo rộng hơn vì danh sách 5 tướng dài hơn)
                if (vi_tri_hien_tai > 150) vi_tri_hien_tai = 150;
                if (vi_tri_hien_tai < -150) vi_tri_hien_tai = -150;

                chonLogo.style.transform = `translate3d(${vi_tri_hien_tai}px, 0, 0)`;
            });

            // Mouse Up
            window.addEventListener("mouseup", () => {
                if (!dang_keo) return;
                dang_keo = false;
                chonLogo.style.cursor = "pointer"; 

                // Hiệu ứng nảy về giữa
                chonLogo.style.transition = "transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
                vi_tri_hien_tai = 0;
                chonLogo.style.transform = `translate3d(0, 0, 0)`;
            });
        }
    });
});


// tăng sức mạnh tướng
// --- XỬ LÝ KÉO THẢ VÀ CLICK CHO PHẦN "TĂNG SỨC MẠNH" ---
const tangSucManhSection = document.querySelector('.tangsucmanhtuong');
const wrapperIcons = tangSucManhSection ? tangSucManhSection.querySelector('.wrapper-icons') : null;

if (wrapperIcons && tangSucManhSection) {
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let draggedDistance = 0; 

    // 1. KHI NHẤN CHUỘT (MOUSE DOWN)
    wrapperIcons.addEventListener("mousedown", (e) => {
        isDragging = true;
        draggedDistance = 0;
        startX = e.clientX - currentTranslate;
        
        wrapperIcons.style.transition = "none"; 
        wrapperIcons.style.cursor = "grabbing"; 
        e.preventDefault(); 
    });

    // 2. KHI KÉO CHUỘT (MOUSE MOVE)
    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;

        const x = e.clientX;
        currentTranslate = x - startX;
        draggedDistance = Math.abs(currentTranslate); // Tính khoảng cách đã kéo

        // Giới hạn kéo (Limit)
        if (currentTranslate > 100) currentTranslate = 100;
        if (currentTranslate < -100) currentTranslate = -100;

        wrapperIcons.style.transform = `translate3d(${currentTranslate}px, 0, 0)`;
    });

    // 3. KHI THẢ CHUỘT (MOUSE UP)
    window.addEventListener("mouseup", (e) => {
        if (!isDragging) return;
        
        isDragging = false;
        wrapperIcons.style.cursor = "grab"; 

        // Hiệu ứng nảy về giữa
        wrapperIcons.style.transition = "transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
        currentTranslate = 0;
        wrapperIcons.style.transform = `translate3d(0, 0, 0)`;
    });

    // --- XỬ LÝ CLICK (CHUYỂN TAB) ---
    const icons = tangSucManhSection.querySelectorAll('.khung-logo-2');
    const mediaContents = tangSucManhSection.querySelectorAll('.media-content');
    const textContents = tangSucManhSection.querySelectorAll('.text-content');

    icons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            // A. Nếu đã kéo chuột quá 5px thì coi như là KÉO -> Không Click
            if (draggedDistance > 5) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            
            // B. Nếu là Click thật -> Thực hiện chuyển Tab
            
            // 1. Xóa class active cũ
            icons.forEach(i => i.classList.remove('active'));
            mediaContents.forEach(m => m.classList.remove('active'));
            textContents.forEach(t => t.classList.remove('active'));

            // 2. Active icon được bấm
            this.classList.add('active');

            // 3. Lấy ID từ data-target
            const targetId = this.getAttribute('data-target');

            // 4. Hiện Video/Ảnh tương ứng
            const targetMedia = document.getElementById(`media-${targetId}`);
            if (targetMedia) targetMedia.classList.add('active');

            // 5. Hiện Text tương ứng
            const targetText = document.getElementById(`text-${targetId}`);
            if (targetText) targetText.classList.add('active');
        });
    });
}

// ============================================================
// XỬ LÝ RIÊNG CHO PHẦN: PHẦN THƯỞNG ĐĂNG NHẬP (LEVEL 1-10)
// ============================================================
const levelRewardSection = document.getElementById('phan-thuong-len-cap');

if (levelRewardSection) {
    const wrapper = levelRewardSection.querySelector('.wrapper-icons');
    const container = levelRewardSection.querySelector('.chon-logo-tangsucmanh');

    // --- 1. XỬ LÝ KÉO THẢ (DRAG) ---
    let isDown = false;
    let startX;
    let scrollLeft;
    let currentTrans = 0;
    let prevTrans = 0;
    let isDragging = false; // Cờ để phân biệt giữa Kéo và Click

    wrapper.addEventListener('mousedown', (e) => {
        isDown = true;
        wrapper.style.cursor = 'grabbing';
        wrapper.style.transition = 'none'; // Tắt transition để kéo dính chuột
        startX = e.pageX - wrapper.offsetLeft;
        isDragging = false; // Mới bấm xuống chưa tính là kéo
    });

    wrapper.addEventListener('mouseleave', () => {
        isDown = false;
        wrapper.style.cursor = 'grab';
        handleSnapBack(); // Thả chuột ra ngoài cũng tự nảy về
    });

    wrapper.addEventListener('mouseup', () => {
        isDown = false;
        wrapper.style.cursor = 'grab';
        handleSnapBack(); // Thả chuột thì nảy về vị trí hợp lệ
    });

    wrapper.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - wrapper.offsetLeft;
        const walk = (x - startX); // Tốc độ kéo
        
        // Nếu di chuyển chuột hơn 5px thì coi là ĐANG KÉO (để chặn click)
        if (Math.abs(walk) > 5) {
            isDragging = true;
        }

        currentTrans = prevTrans + walk;
        
        // Giới hạn kéo (Có thêm hiệu ứng đàn hồi nhẹ +/- 50px)
        const minTrans = -(wrapper.scrollWidth - container.offsetWidth) - 50;
        const maxTrans = 50;

        if (currentTrans > maxTrans) currentTrans = maxTrans;
        if (currentTrans < minTrans) currentTrans = minTrans;

        wrapper.style.transform = `translateX(${currentTrans}px)`;
    });

    // Hàm xử lý nảy về vị trí đúng (Snap Back)
    function handleSnapBack() {
        wrapper.style.transition = 'transform 0.3s ease-out';
        
        const maxScroll = -(wrapper.scrollWidth - container.offsetWidth);
        
        if (currentTrans > 0) {
            currentTrans = 0; // Nảy về đầu trái
        } else if (currentTrans < maxScroll) {
            currentTrans = maxScroll; // Nảy về đầu phải
        }
        
        wrapper.style.transform = `translateX(${currentTrans}px)`;
        prevTrans = currentTrans; // Lưu lại vị trí cuối cùng
    }

    // --- 2. XỬ LÝ CLICK CHỌN LEVEL ---
    const icons = levelRewardSection.querySelectorAll('.khung-logo-2');
    const images = levelRewardSection.querySelectorAll('.media-content');
    const texts = levelRewardSection.querySelectorAll('.text-content');

    icons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            // Nếu đang kéo chuột thì KHÔNG chạy lệnh click
            if (isDragging) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }

            // Reset active cũ
            icons.forEach(i => i.classList.remove('active'));
            images.forEach(img => img.classList.remove('active'));
            texts.forEach(txt => txt.classList.remove('active'));

            // Active mới
            this.classList.add('active');
            const targetId = this.getAttribute('data-target');

            // Tìm theo ID mới (reward-img-...)
            const targetImg = document.getElementById(`reward-img-${targetId}`);
            if (targetImg) targetImg.classList.add('active');

            const targetText = document.getElementById(`reward-text-${targetId}`);
            if (targetText) targetText.classList.add('active');
        });
    });
}