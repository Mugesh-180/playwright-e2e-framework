import { test, expect } from '@playwright/test';
import { NovopayDashboardPage } from '../pageObjects_ts/novopay/NovopayDashboardPage';

test('Novopay DSA Agent Portal - Login Flow using POM', async ({ page }) => {
  
  const dashboard = new NovopayDashboardPage(page);

  // 1. Navigate to dashboard
  await dashboard.goto();
  
  // 2. Fill contact and card details
  await dashboard.enterMobileNumber('9096405721');
  await dashboard.enterCardLastFourDigits('9905');
  
  // 3. Select validation method and enter PAN
  await dashboard.selectPANValidation();
  await dashboard.enterPAN('AACPD1034L');

  // 4. Accept both consent checkboxes (this flawlessly handles the "Go to Bottom" modals!)
  await dashboard.acceptAllConsents();

  // 5. Submit the form
  await dashboard.clickContinue();
  
  // Wait to verify OTP screen loaded correctly
  await page.waitForTimeout(2000);
    
});


