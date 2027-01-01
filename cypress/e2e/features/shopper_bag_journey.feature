Feature: Shopper bag journey
  As a customer
  I want to browse books and manage my bag
  So that I can verify my selected items and totals

  Scenario: Sort descending, add a book, and verify bag totals
    Given I open the bookstore catalog page
    When I sort books by "price_desc"
    Then the books should be sorted by "price_desc"
    When I open the first sorted book
    And I add 1 books to bag
    Then the bag count should be 1
    When I open the shopping bag
    Then the bag should contain 1 item
    And the bag subtotal, delivery, and grand total should be consistent

  Scenario: Removing the only bag item shows the empty bag state
    Given I open the bookstore catalog page
    When I open the first sorted book
    And I add 1 books to bag
    When I open the shopping bag
    And I remove the first bag item
    Then the shopping bag should be empty
