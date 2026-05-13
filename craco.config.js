const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
    webpack: {
        configure: (config) => {
            config.output.publicPath = "auto"; 
            config.plugins.push(
                new ModuleFederationPlugin({
                    name: "orders",
                    filename: "remoteEntry.js",
                    exposes: {
                        "./OrdersApp": "./src/App",
                    },
                    shared: {
                        // react: {
                        //     singleton: true,
                        //     requiredVersion: false,
                        // },
                        // "react-dom": {
                        //     singleton: true,
                        //     requiredVersion: false,
                        // },
                    },
                })
            );
            return config;
        },
    },
};