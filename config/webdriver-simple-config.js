const { Builder, By, until } = require('selenium-webdriver');
const { Options } = require('selenium-webdriver/chrome');

class WebDriverSimpleConfig {
    static getChromeOptions() {
        const options = new Options();
        
        options.addArguments('--no-sandbox');
        options.addArguments('--disable-dev-shm-usage');
        options.addArguments('--window-size=1920,1080');
        
        return options;
    }

    static async createDriver() {
        const gridUrl = 'http://localhost:4444';
        let driver;

        try {
            driver = await new Builder()
                .forBrowser('chrome')
                .setChromeOptions(this.getChromeOptions())
                .usingServer(gridUrl)
                .build();

            await driver.manage().window().maximize();
            await driver.manage().setTimeouts({ 
                implicit: 15000, 
                pageLoad: 30000 
            });

            return driver;

        } catch (error) {
            console.error('Error creando el driver de Chrome:', error.message);
            throw error;
        }
    }
}

module.exports = { WebDriverSimpleConfig, By, until };
