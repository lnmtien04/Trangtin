module.exports = function(content) {
    var match = content.match(/<img[^>]+src=["']([^"']+)["']/i);
    return match ? match[1] : '';
};