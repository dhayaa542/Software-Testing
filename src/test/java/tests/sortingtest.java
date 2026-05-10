package tests;

import org.testng.annotations.Test;
import base.BaseTest;
import pages.sorting;

public class sortingtest extends BaseTest {

	@Test
	public void maincalling() 
	{
		page.navigate("https://www.decathlon.de/");
		sorting sortPage = new sorting(page);
		sortPage.sortingproduct("running shoe", "150");
	}

}
