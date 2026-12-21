-- ============================================================
-- CouponHub schema (MySQL 8 / MariaDB) — mirrors the UI data shapes
-- ============================================================
SET NAMES utf8mb4;

DROP TABLE IF EXISTS newsletter_subscribers;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS upcoming_sales;
DROP TABLE IF EXISTS blog_tags;
DROP TABLE IF EXISTS blog_popular_tags;
DROP TABLE IF EXISTS trending_articles;
DROP TABLE IF EXISTS blog_categories;
DROP TABLE IF EXISTS shopping_guides;
DROP TABLE IF EXISTS articles;
DROP TABLE IF EXISTS deals;
DROP TABLE IF EXISTS trust_bar;
DROP TABLE IF EXISTS coupons;
DROP TABLE IF EXISTS trusted_brands;
DROP TABLE IF EXISTS trending_brands;
DROP TABLE IF EXISTS stores;

CREATE TABLE stores (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  slug          VARCHAR(80)  NOT NULL UNIQUE,
  name          VARCHAR(120) NOT NULL,
  initials      VARCHAR(4)   NOT NULL,
  brand_color   VARCHAR(9)   NOT NULL,
  description   TEXT         NOT NULL,
  category      VARCHAR(80)  NOT NULL,
  active_deals  INT          NOT NULL DEFAULT 0,
  verified      TINYINT(1)   NOT NULL DEFAULT 1,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE trending_brands (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  slug          VARCHAR(80)  NOT NULL,
  coupon_count  INT          NOT NULL DEFAULT 0,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE trusted_brands (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE coupons (
  id            VARCHAR(16)  PRIMARY KEY,
  kind          ENUM('featured','hero') NOT NULL DEFAULT 'featured',
  store_name    VARCHAR(120) NOT NULL,
  store_slug    VARCHAR(80)  NOT NULL,
  title         VARCHAR(160) NULL,       -- featured
  description   VARCHAR(255) NULL,       -- featured
  headline      VARCHAR(120) NULL,       -- hero
  image_alt     VARCHAR(160) NULL,       -- hero
  code          VARCHAR(40)  NOT NULL,
  verified      TINYINT(1)   NOT NULL DEFAULT 1,
  ends_today    TINYINT(1)   NOT NULL DEFAULT 0,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE trust_bar (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  icon          VARCHAR(40)  NOT NULL,
  title         VARCHAR(80)  NOT NULL,
  caption       VARCHAR(120) NOT NULL,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE deals (
  id             VARCHAR(16)  PRIMARY KEY,
  store_name     VARCHAR(120) NOT NULL,
  store_slug     VARCHAR(80)  NOT NULL,
  variant_label  VARCHAR(40)  NULL,
  description    TEXT         NOT NULL,
  active_coupons INT          NOT NULL DEFAULT 0,
  avg_discount   INT          NOT NULL DEFAULT 0,
  verified       TINYINT(1)   NOT NULL DEFAULT 1,
  category       ENUM('Fashion','Lifestyle','Home') NOT NULL,
  coupon_type    ENUM('Promo Code','Sale')          NOT NULL,
  featured       TINYINT(1)   NOT NULL DEFAULT 0,
  expiring_soon  TINYINT(1)   NOT NULL DEFAULT 0,
  banner_headline VARCHAR(80) NOT NULL,
  banner_caption  VARCHAR(120) NOT NULL,
  banner_tint     VARCHAR(9)  NOT NULL,
  sort_order      INT         NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE articles (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  slug          VARCHAR(120) NOT NULL UNIQUE,
  kind          ENUM('featured','latest') NOT NULL DEFAULT 'latest',
  title         VARCHAR(200) NOT NULL,
  excerpt       VARCHAR(255) NOT NULL,
  category      VARCHAR(80)  NOT NULL,
  category_tint VARCHAR(9)   NOT NULL DEFAULT '#2563eb',
  read_minutes  INT          NOT NULL DEFAULT 5,
  published_ago VARCHAR(60)  NOT NULL,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE shopping_guides (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  slug          VARCHAR(120) NOT NULL UNIQUE,
  title         VARCHAR(200) NOT NULL,
  description   VARCHAR(255) NOT NULL,
  icon          VARCHAR(40)  NOT NULL,
  tint          VARCHAR(9)   NOT NULL,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE blog_categories (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  label         VARCHAR(80)  NOT NULL,
  icon          VARCHAR(40)  NOT NULL,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE trending_articles (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  rank_no       INT          NOT NULL,
  title         VARCHAR(200) NOT NULL,
  read_minutes  INT          NOT NULL DEFAULT 5
) ENGINE=InnoDB;

CREATE TABLE blog_popular_tags (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  label         VARCHAR(80)  NOT NULL,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE blog_tags (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  label         VARCHAR(80)  NOT NULL,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

CREATE TABLE upcoming_sales (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  window_label  VARCHAR(60)  NOT NULL,
  sort_order    INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- Write targets (for the newsletter form + future auth)
CREATE TABLE newsletter_subscribers (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  email         VARCHAR(190) NOT NULL UNIQUE,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  contact       VARCHAR(190) NOT NULL UNIQUE,  -- email or mobile
  name          VARCHAR(120) NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
