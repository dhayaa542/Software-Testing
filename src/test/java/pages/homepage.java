package pages;

import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;

public class homepage {

    private final Page page;
    private final String menButton = "text=Men";
    private final String sneakerButton = "text=Sneakers";

    public homepage(Page page) 
    {
        this.page = page;
    }

    public void homepageloadchecking() 
    {
    	if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.waitForLoadState();
    }

    public void heroimagechecking() 
    {
    	if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.getByRole(AriaRole.LINK,new Page.GetByRoleOptions().setName("Salomon Schuhe").setExact(true)).waitFor();
    }

    public void cookievisible() 
    {
        if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
    }

    public void navigationtest() 
    {
    	if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.locator(menButton).first().waitFor();
        page.locator(menButton).first().click();
        page.locator(sneakerButton).first().waitFor();
        page.locator(sneakerButton).first().click();
        page.waitForLoadState();
    }

    public void footercheck() 
    {
    	if (page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).isVisible()) 
        {
            page.getByRole(AriaRole.BUTTON,new Page.GetByRoleOptions().setName("Alle akzeptieren")).click();
        }
        page.getByText("Decathlon App herunterladenMembership Konto anlegenGutscheine und").waitFor();
    }
}