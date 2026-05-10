package base;

import com.microsoft.playwright.*;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;

public class BaseTest {
	protected Playwright playwright;
	   protected Browser browser;
	   protected Page page;

	   @BeforeMethod
	   public void maincalling() 
	   {
	       playwright = Playwright.create();
	       browser = playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(false).setSlowMo(2000));
	       page = browser.newPage();
	   }

	   @AfterMethod
	   public void endofwebsite() 
	   {
	       if (browser != null) browser.close();
	       if (playwright != null) playwright.close();
	   }
}
