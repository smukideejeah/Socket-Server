export default (length = 13, pattern = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890") => {
    let key = '';
    const max = pattern.length - 1;
    const split = pattern.split('');

    for (let i = 0; i < length; i++) {
        key += split[Math.floor(Math.random() * (max + 1))];
    }

    return key;
}