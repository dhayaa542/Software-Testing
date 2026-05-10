package pages;

import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;

public class search {

    private final Page page;
    private final String search = "#search-input-header-modal";
    private final String searchbutton = "#search-input-header-modal";

    public search(Page page) 
    {
        this.page = page;
    }

    public void searchproduct(String searches) 
    {
    	if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.click(searchbutton);
        page.fill(search, searches);
        page.press(search, "Enter");
    }

    public void searchfakeproduct(String searches) 
    {
    	if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.click(searchbutton);
        page.fill(search, searches);
        page.press(search, "Enter");
    }

    public void searchresult(String searches) 
    {
    	if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.click(searchbutton);
        page.fill(search, searches);
        page.press(search, "Enter");
        page.waitForURL("https://www.decathlon.de/search?Ntt=Hoodie");
    }

    public void searchsuggestion(String searches)
    {
    	if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible())
		{
			page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
	    }
		page.click(searchbutton);
		page.fill(search, searches); 
		page.locator("text = Indoor Cycling").waitFor();
    }
}