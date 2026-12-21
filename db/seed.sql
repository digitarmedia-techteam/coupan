-- ============================================================
-- CouponHub seed — mirrors the original mock data exactly
-- ============================================================
SET NAMES utf8mb4;

INSERT INTO stores (slug, name, initials, brand_color, description, category, active_deals, verified, sort_order) VALUES
('adidas','Adidas','AD','#111827','Performance and lifestyle sportswear trusted by athletes worldwide.','Shoes & Footwear',18,1,1),
('amazon','Amazon','AM','#f59e0b','The world''s largest online retailer with electronics, fashion, and more you need.','Electronics & Home',45,1,2),
('apple','Apple','AP','#111827','Premium devices and accessories — iPhone, Mac, iPad and the apps that power them.','Electronics',20,1,3),
('ikea','IKEA','IK','#1d4ed8','Affordable, well-designed furniture and home accessories for every room.','Home & Living',22,1,4),
('loreal','L''Oréal','LO','#be123c','Beauty expertise and skincare from the world''s leading beauty house.','Beauty',15,1,5),
('myntra','Myntra','MY','#ec4899','Premium fashion and lifestyle destination with the best brands on its platform.','Fashion & Lifestyle',45,1,6),
('nike','Nike','NK','#111827','Iconic athletic footwear, apparel and gear engineered for every kind of athlete.','Shoes & Footwear',30,1,7),
('samsung','Samsung','SA','#1e3a8a','Smartphones, TVs and smart home tech with advanced innovation.','Electronics',25,1,8),
('urban-outfitters','Urban Outfitters','UO','#111827','Trendy clothing, accessories and homeware for the style-conscious.','Fashion',17,1,9),
('walmart','Walmart','WM','#2563eb','One-stop shop for savings, electronics and home goods with reliable prices daily.','Home Appliances',28,1,10);

INSERT INTO trending_brands (name, slug, coupon_count, sort_order) VALUES
('Amazon','amazon',45,1),('Myntra','myntra',35,2),('Nike','nike',30,3),
('Flipkart','flipkart',28,4),('Samsung','samsung',25,5),('Apple','apple',20,6);

INSERT INTO trusted_brands (name, sort_order) VALUES
('Amazon',1),('Nike',2),('Apple',3),('Walmart',4),('Samsung',5),('Adidas',6),('Myntra',7),('IKEA',8);

INSERT INTO coupons (id, kind, store_name, store_slug, title, description, headline, image_alt, code, verified, ends_today, sort_order) VALUES
('hero','hero','Urban Outfitters','urban-outfitters',NULL,NULL,'50% OFF Storewide','Sneakers and headphones on sale','URBAN50',1,1,0),
('c1','featured','Amazon','amazon','20% OFF Electronics','Amazon top electronics and gadgets',NULL,NULL,'AMAZON20',1,1,1),
('c2','featured','Nike','nike','Extra 25% OFF Shoes','Valid on select footwear items',NULL,NULL,'NIKE25',1,1,2),
('c3','featured','Walmart','walmart','Save $50 on Orders Over $300','Applicable site-wide for registered users',NULL,NULL,'SAVE50',1,1,3),
('c4','featured','Apple','apple','$100 OFF Accessories','Save on cases, chargers, and more',NULL,NULL,'APPLE100',1,1,4),
('c5','featured','Adidas','adidas','30% OFF Sportswear','Discount on athletic apparel',NULL,NULL,'ADIDAS30',1,1,5),
('c6','featured','IKEA','ikea','Extra 20% OFF Home Items','Valid on decor, furniture, and more',NULL,NULL,'TARGET20',1,1,6),
('c7','featured','Samsung','samsung','Save Up to 40% on Tech','Clearance deals on smart home',NULL,NULL,'TECH40',1,1,7),
('c8','featured','L''Oréal','loreal','Buy 1 Get 1 Free','Mix and match beauty products',NULL,NULL,'BEAUTYBOGO',1,1,8);

INSERT INTO trust_bar (icon, title, caption, sort_order) VALUES
('ShieldCheck','100% Verified','All coupons are tested',1),
('Star','Top Brands','1000+ stores online',2),
('Tag','Best Deals','Updated daily',3),
('Wallet','Save More','Exclusive offers',4);

INSERT INTO deals (id, store_name, store_slug, variant_label, description, active_coupons, avg_discount, verified, category, coupon_type, featured, expiring_soon, banner_headline, banner_caption, banner_tint, sort_order) VALUES
('d1','Myntra','myntra',NULL,'Premium fashion and lifestyle destination. Find the best deals on top brands.',45,25,1,'Fashion','Promo Code',1,0,'FLAT 20% OFF','On Top Brands','#fce7ef',1),
('d2','Myntra','myntra-fwd','FWD','Premium fashion and lifestyle destination. Find the best deals on top brands.',45,25,1,'Fashion','Promo Code',1,0,'EXTRA 20% OFF','On FWD Collection','#efe3d2',2),
('d3','Myntra','myntra-now','Now','Premium fashion and lifestyle destination. Find the best deals on top brands.',45,25,1,'Lifestyle','Sale',1,1,'BEST DEALS','On Top Trending Styles','#dcede1',3),
('d4','Myntra','myntra-luxury','Luxury','Premium fashion and lifestyle destination. Find the best deals on top brands.',45,25,1,'Fashion','Promo Code',1,0,'UP TO 40% OFF','On Luxury Brands','#1c1c1e',4),
('d5','Myntra','myntra-wallet','Wallet','Premium fashion and lifestyle destination. Find the best deals on top brands.',45,25,1,'Lifestyle','Promo Code',0,0,'EXTRA 10% OFF','With Myntra Wallet','#dbeafe',5);

INSERT INTO articles (slug, kind, title, excerpt, category, category_tint, read_minutes, published_ago, sort_order) VALUES
('how-to-save-10000-every-year','featured','How to Save $10,000 Every Year Shopping Online','Simple strategies and smart hacks that can help you save big on every online purchase.','Shopping Tips','#2563eb',6,'Updated 2 days ago',0),
('amazon-sale-guide-2025','latest','Amazon Sale Guide 2025: Tips to Get the Best Deals','Everything you need to know before the next Amazon sale.','Amazon','#f59e0b',7,'2 days ago',1),
('myntra-end-of-reason-sale','latest','Myntra End of Reason Sale: Best Deals & Tips','Top fashion deals, coupon codes and shopping hacks.','Fashion','#ec4899',6,'3 days ago',2),
('best-laptop-deals-students-2025','latest','Best Laptop Deals for Students in 2025','Find the best laptop offers and student discounts.','Electronics','#8b5cf6',8,'5 days ago',3),
('cheap-flight-tickets-2025','latest','How to Get Cheap Flight Tickets in 2025','Secret tips to book flights at the lowest prices.','Travel','#22c55e',5,'1 week ago',4);

INSERT INTO shopping_guides (slug, title, description, icon, tint, sort_order) VALUES
('amazon-great-indian-festival','Complete Guide to Amazon Great Indian Festival','Everything you need to know before the sale starts.','Gift','#fee2e2',1),
('cashback-explained','How Cashback Works & How to Maximize It','Learn cashback tips to save extra on every order.','Coins','#dcfce7',2),
('coupon-codes-explained','Coupon Codes Explained: A Complete Beginner''s Guide','Understand how coupon codes work and how to use them.','Ticket','#dbeafe',3);

INSERT INTO blog_categories (label, icon, sort_order) VALUES
('All','LayoutGrid',1),('Shopping Tips','ShoppingBag',2),('Fashion','Shirt',3),('Electronics','Smartphone',4),
('Travel','Plane',5),('Bank Offers','Landmark',6),('Credit Cards','CreditCard',7),('Cashback','Coins',8),
('Student Deals','GraduationCap',9),('More','MoreHorizontal',10);

INSERT INTO trending_articles (rank_no, title, read_minutes) VALUES
(1,'How to Save $10,000 Every Year Shopping Online',6),
(2,'Best Credit Card Offers for Online Shopping',5),
(3,'Top Coupon Websites in India',4);

INSERT INTO blog_popular_tags (label, sort_order) VALUES
('Amazon',1),('Myntra',2),('Flipkart',3),('Travel',4),('Fashion',5),('Electronics',6);

INSERT INTO blog_tags (label, sort_order) VALUES
('Amazon Sale',1),('Myntra Offers',2),('Flipkart Sale',3),('Fashion',4),('Electronics',5),('Travel',6),
('Cashback',7),('Credit Cards',8),('Student Discounts',9),('Diwali Sale',10),('Prime Day',11),('Bank Offers',12);

INSERT INTO upcoming_sales (name, window_label, sort_order) VALUES
('Independence Day Sale','10 Aug – 15 Aug',1),
('Amazon Great Indian Festival','27 Sep – 05 Oct',2),
('Flipkart Big Billion Days','20 Sep – 27 Sep',3);
