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
    // 4 friends for 4x4 grid (8 pairs)
    const friendsPool = [
        './assets/cards/friends/friend1.jpg',
        './assets/cards/friends/friend2.jpg',
        './assets/cards/friends/friend3.jpg',
        './assets/cards/friends/friend4.jpg'
    ];

    return friendsPool;
}
