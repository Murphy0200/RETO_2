const { WebDriverSimpleConfig, By, until } = require('../config/webdriver-simple-config');
const { createDriver } = require('../config/webdriver-simple-config');

async function testLogin() {
  const driver = await WebDriverSimpleConfig.createDriver();


  try {
    console.log('Iniciando prueba de login en SauceDemo');
    await driver.get('https://www.saucedemo.com/');

    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    
    await driver.wait(until.urlContains('inventory'), 5000);

    console.log('Login exitoso');
  } catch (error) {
    console.error('Error en el login:', error);
  } finally {
    await driver.quit();
  }
}

testLogin();
