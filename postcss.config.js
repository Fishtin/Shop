module.exports = {
    plugins: [
        require('postcss-import'),
        require('@tailwindcss/postcss'), // вместо просто 'tailwindcss'
        require('autoprefixer'),
    ]
};