package tests;

import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import base.BaseTest;
import pages.negative;

public class negativetesting extends BaseTest {

    private negative negativePage;

    @BeforeMethod
    public void maincalling() 
    {
        page.navigate("https://www.decathlon.de/");
        negativePage = new negative(page);
    }

    @Test
    public void specialcharacter() 
    {
        negativePage.negativecharacter();
    }

    @Test
    public void openempty() 
    {
        negativePage.negativeempty();
    }

    @Test
    public void withoutsize() 
    {
        negativePage.negativesize();
    }
}