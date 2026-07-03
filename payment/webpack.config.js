import HtmlWebpackPlugin from 'html-webpack-plugin';
import webpack from 'webpack';
const { ModuleFederationPlugin } = webpack.container;

export default {
    mode: 'development',
    entry: './src/index.js',
    devServer: {
        port: 8083,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
            'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization'
        }
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html'
        }),
        new ModuleFederationPlugin({
            name: 'payment_mfe',
            filename: 'payment_mfe_meta.js',
            exposes: {
                './Payment': './src/bootstrap.js'
            }
        })
    ],
}