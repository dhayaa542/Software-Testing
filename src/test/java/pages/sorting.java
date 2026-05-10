package pages;

import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;

public class sorting {

    private final Page page;
    private final String searchBox = "#search-input-header-modal";
    private final String genderFilter = "button:has-text('Geschlecht')";
    private final String price = "button:has-text('Preis')";
    private final String gender = "label:has-text('Herren')";
    private final String maximum = "input[aria-label='maximum'], input[aria-label='Maximum']";

    public sorting(Page page) 
    {
        this.page = page;
    }

    public void sortingproduct(String product, String maxPrice) 
    {
        if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren") ).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.click(searchBox);
        page.fill(searchBox, product);
        page.press(searchBox, "Enter");
        page.waitForLoadState();
        page.click(genderFilter);
        page.click(gender);
        page.click(price);
        page.press(maximum, "Control+A");
        page.press(maximum, "Backspace");
        page.fill(maximum, maxPrice);
        page.press(maximum, "Enter");
        page.waitForLoadState();
    }
}