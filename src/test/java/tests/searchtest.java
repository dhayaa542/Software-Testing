package tests;

import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;
import base.BaseTest;
import pages.search;

public class searchtest extends BaseTest {

    private search searchPage;

    @BeforeMethod
    public void maincalling() 
    {
        page.navigate("https://www.decathlon.de/");
        searchPage = new search(page);
    }

    @Test
    public void reasonableproduct() 
    {
        searchPage.searchproduct("Hoodie");
    }

    @Test
    public void seachingfakeproduct() 
    {
        searchPage.searchfakeproduct("superfakeproduct");
    }

    @Test
    public void searchresultverification() 
    {
        searchPage.searchresult("Hoodie");
    }

    @Test
    public void suggestion()
    {
        searchPage.searchsuggestion("cycl");
    }
}