require('dotenv').config();

const path = require('path');
const fs = require('fs')
const webpack = require('webpack');

const tmHeader = fs.readFileSync('./src/header.txt', 'utf8')
                   .replace("{BundleFileUrl}", process.env.BuildFilePath)

module.exports = {
  entry: './src/main.js',
  output: {
    filename: 'ytmg.js',
    path: path.resolve(__dirname, 'build'),
  },
  plugins: [
    new webpack.BannerPlugin({
      banner: tmHeader,
      raw: true,  
      entryOnly: true,
    }),
  ],
  module: {
    rules: [
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/i,
        type: 'asset/inline',  // Base64 encode and inline images
      },
      {
        test: /\.(txt|html)$/,
        type: 'asset/source',  // Import raw text as string
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: 'babel-loader', // optional: transpile with Babel if desired
      },
    ],
  },
  optimization: {
    minimize: false,
  },
  mode: 'production',
};
