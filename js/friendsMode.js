// ==========================================
// 👥 FRIENDS MODE MANAGEMENT
// ==========================================

const SESSION_STORAGE_KEY = 'friendsModeActive';

function isFriendsModeActive() {
    return sessionStorage.getItem(SESSION_STORAGE_KEY) === 'true';
}

function activateFriendsMode() {
    sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
    window.location.href = 'game.html';
}

function deactivateFriendsMode() {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    window.location.reload();
}

function getFriendsDeck() {
    const friendsPool = [
        'assets/cards/friends/friend1.png',
        'assets/cards/friends/friend2.png',
        'assets/cards/friends/friend3.png',
        'assets/cards/friends/friend4.png',
        'assets/cards/friends/friend5.png',
        'assets/cards/friends/friend6.png'
    ];

    return friendsPool;
}
