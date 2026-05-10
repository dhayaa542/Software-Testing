This project is an end-to-end website testing for Decathlon Germany. 
Built using Java and Maven. The framework follows the Page Object Model 
(POM) design pattern and did automated tests for homepage validation, 
search functionality, sorting and filtering, and negative scenarios. 

And I have used Playwright Codegen (Recording) to get the locator of the 
buttons, etc... 

Features Tested: 

1.Homepage Testing: 
• Verify homepage loads successfully 
• Verify hero banners are visible 
• Verify navbar links work 
• Verify footer links are visible 
• Verify cookie popup behaviour 

2.Search Functionality Testing: 
• Search valid product (“hoodie”) 
• Search invalid product 
• Verify search suggestions appear 
• Verify search results page loads 

3.Sorting Testing: 
• Sort by Gender 
• Sort by Price (maximum) 
4.Negative Testing: 
• Search invalid keyword 
• Attempt add-to-cart without selecting size 
• Open empty cart 

Framework Design: 
• BaseTest for Start and Stop of Website 
• Page classes for features to be done 
• Test classes for executing the test cases
