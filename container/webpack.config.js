import HtmlWebpackPlugin from 'html-webpack-plugin';
import webpack from 'webpack';
const { ModuleFederationPlugin } = webpack.container;

export default {
    mode: 'development',
    entry: './src/index.js',
    devServer: {
        port: 8080,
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
            name: 'container',
            remotes: {
                'cart_mfe': 'cart_mfe@http://localhost:8082/cart_mfe_meta.js',
                'productlist_mfe': 'productlist_mfe@http://localhost:8081/products_mfe_meta.js',
                'payment_mfe': 'payment_mfe@http://localhost:8083/payment_mfe_meta.js'
            }
        })
    ]
}