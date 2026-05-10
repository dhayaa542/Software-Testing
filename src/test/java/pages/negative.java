package pages;

import org.testng.Assert;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;

public class negative {

    private final Page page;
    private final String searchBox = "#search-input-header-modal";
    private final String addtocart = "button:has-text('Add to cart'),button:has-text('Add to Cart'),button:has-text('In den Warenkorb')";

    public negative(Page page) 
    {
        this.page = page;
    }

    public void negativecharacter() 
    {
        if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.click(searchBox);
        page.fill(searchBox, "@#$%^&*");
        page.press(searchBox, "Enter");
        page.waitForLoadState();
        Assert.assertTrue(page.url().contains("%40") || page.url().contains("@"));
    }

    public void negativeempty() 
    {
        if (page.isVisible("button:has-text('Alle akzeptieren')")) 
        {
            page.click("button:has-text('Alle akzeptieren')");
        }
        page.click("a[href*='cart']");
        page.waitForLoadState();
        Assert.assertTrue(page.locator("body").textContent().contains("Your shopping cart is empty")|| page.locator("body").textContent().contains("Warenkorb"));
    }

    public void negativesize() 
    {
        if (page.isVisible("button:has-text('Alle akzeptieren')")) 
        {
            page.click("button:has-text('Alle akzeptieren')");
        }
        page.click(searchBox);
        page.fill(searchBox, "running shoe");
        page.press(searchBox, "Enter");
        page.waitForLoadState();
        page.locator("article").first().click();
        page.waitForLoadState();
        page.click(addtocart);
        page.waitForLoadState();
        Assert.assertTrue(page.locator("body").textContent().contains("Size")|| page.locator("body").textContent().contains("Größe"));
    }
}