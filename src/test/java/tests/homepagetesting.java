package tests;

import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import base.BaseTest;
import pages.homepage;

public class homepagetesting extends BaseTest {

    private homepage homePage;

    @BeforeMethod
    public void maincalling() 
    {
        page.navigate("https://www.decathlon.de/");
        homePage = new homepage(page);
    }

    @Test
    public void homepageLoading() 
    {
        homePage.homepageloadchecking();
    }

    @Test
    public void heroimagevisible() {
        homePage.heroimagechecking();
    }

    @Test
    public void cookievisible() {
        homePage.cookievisible();
    }

    @Test
    public void navigationchecking() {
        homePage.navigationtest();
    }

    @Test  
    public void verifyFooterVisible() {
        homePage.footercheck();
    }
}