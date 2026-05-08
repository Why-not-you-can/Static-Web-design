function handleSubmit(event) {
    event.preventDefault();
    var form = event.target;
    var username = form.elements['username'].value;
    var password = form.elements['password'].value;
    if (username === '123' && password === '123') {
        alert('登录成功！');
        document.getElementById('loginForm').classList.add('hidden');
        document.getElementById('welcomeContainer').classList.remove('hidden');
    } else {
        alert('账号或密码错误，请重试！');
    }
}