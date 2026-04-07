document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value;
    const password = this.querySelector('input[type="password"]').value;
    
    // 教學演示：顯示資訊已被「攔截」
    console.log("釣魚成功！攔截到資料：", { email, password });
    alert("為了您的安全，此為教學用復刻網站。在真實釣魚網站中，您的資料已經被駭客取走。");
});