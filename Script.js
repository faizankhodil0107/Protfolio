function handleContact(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // demo: save to localStorage
    const sent = {
        name,
        email,
        message,
        at: new Date().toISOString()
    };
    const prev = JSON.parse(localStorage.getItem('messages') || '[]');
    prev.push(sent);
    localStorage.setItem('messages', JSON.stringify(prev));

    document.getElementById('sent').style.display = 'block';
    setTimeout(() => {
        document.getElementById('sent').style.display = 'none';
    }, 3500);
    e.target.reset();
}