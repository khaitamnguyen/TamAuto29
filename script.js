
document.addEventListener("DOMContentLoaded", function() {

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.onsubmit = function(e) {
            e.preventDefault();
            const userField = document.getElementById("username");
            const passField = document.getElementById("password");
            if (userField.value.trim() === "") {
                alert("Vui lòng nhập Tên đăng nhập!");
                userField.focus(); 
                return;
            }
            if (passField.value.trim() === "") {
                alert("Vui lòng nhập Mật khẩu!");
                passField.focus(); 
                return;
            }
            alert("Đăng nhập thành công!");
            window.location.href = "index.html";
        };
    }

    const testDriveForm = document.querySelector(".test-drive-form");
    if (testDriveForm) {
        testDriveForm.onsubmit = function(e) {
            e.preventDefault();
            const name = testDriveForm.querySelector("input[placeholder='Họ và tên']").value.trim();
            const phone = testDriveForm.querySelector("input[type='tel']").value.trim();
            const car = testDriveForm.querySelector("select").value;
            const time = testDriveForm.querySelector("input[type='datetime-local']").value;
            if (!name) {
                alert("Bạn chưa nhập Họ và tên.");
                return;
            }
            if (!phone) {
                alert("Bạn chưa nhập Số điện thoại.");
                return;
            }
            if (!car) {
                alert("Vui lòng chọn dòng xe muốn lái thử.");
                return;
            }
            if (!time) {
                alert("Vui lòng chọn thời gian bạn muốn lái thử.");
                return;
            }
            alert("Gửi yêu cầu thành công!");
            testDriveForm.reset();
        };
    }
});