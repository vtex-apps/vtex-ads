# VTEX Ads

The **VTEX Ads** app is a **Store Framework** storefront app that displays ads from the [**VTEX Ads**](https://help.vtex.com/en/docs/tracks/retail-media) platform in your store. It provides ready-to-use blocks that render banners, sponsored products, sponsored brands, and **Story** ads in strategic areas of your store, and blocks that notify ad events and conversions.

> ℹ️ Although the app works with the **Site Editor**, the initial setup requires a developer. You must first declare the blocks in your store theme code. After that, you can adjust their settings in the **Site Editor**.

## Before you begin

- Install the [**VTEX CLI**](https://developers.vtex.com/docs/guides/vtex-io-documentation-vtex-io-cli-installation-and-command-reference) and make sure you have developer permissions in your VTEX account and access to your store theme code.
- Work in a [development workspace](https://developers.vtex.com/docs/guides/vtex-io-documentation-workspace) and publish to the `master` workspace only after validating the ads.
- To display **Story** ads, your store must be enabled for them. **Story** ads are off by default. Open a ticket with [**VTEX Support**](https://help.vtex.com/en/tutorial/how-does-vtex-support-work--2eAT5EyOvaLoHdIWDVaxC3) to request **Story** enablement for your store. After **Story** is enabled, go to the [**VTEX Ads** platform](https://app.ads.vtex.com/) and complete these steps:

    1. In **Settings** > **Ad types**, select **Story** and save.
    2. In **Settings** > **Advertisers**, add **Story** to the ad types of each advertiser that can run **Story** campaigns.

    You can add the `vtex-ads-stories` block to your theme before the store is enabled. Until the placement has eligible **Story** ads, the block renders nothing.

## Configuration

### Step 1: Install the app

Install the app in your account:

```sh
vtex install vtex.vtex-ads
```

### Step 2: Declare the app as a theme dependency

Add the app to the `dependencies` of your theme's `manifest.json` file:

```json
{
  "dependencies": {
    "vtex.vtex-ads": "0.x"
  }
}
```

This makes the following blocks available:

| Block name | Description |
| :--- | :--- |
| `vtex-ads-banner` | Displays sponsored banners. It works on its own and doesn't need child blocks. |
| `vtex-ads-shelf` | Displays sponsored products as a shelf. It requires the `list-context.product-list-static` block, and it accepts the `product-summary.shelf` and `rich-text` blocks. |
| `vtex-ads-sponsored-brands` | Displays sponsored brands as a carousel. It requires the `list-context.product-list-static` block, and it accepts the `product-summary.shelf` and `rich-text` blocks. |
| `vtex-ads-products` | Displays the sponsored products of an ad request. It requires the `product-summary.shelf` block. |
| `vtex-ads-stories` | Displays the **Story** ads carousel, a carousel of 9:16 videos with a player. It works on its own and doesn't need child blocks. |
| `vtex-ads-pixel-event` | Notifies product impression and view events. Use it inside product cards. |
| `vtex-ads-conversion` | Notifies conversion events. Use it on the order placed page. |
| `product-sponsored-tag` | Displays a tag that identifies a sponsored product. |

### Step 3: Set up the app in the VTEX Admin

1. In the **VTEX Admin**, go to **Apps** > **My Apps**.
2. Search for **VTEX Ads** and open the app.
3. Enter your **Publisher ID**, which is required, and your **Brand ID**, which is optional and applies to multi-brand publishers.

### Step 4: Declare the blocks in your theme

Declare the blocks on the pages where you want to display ads. The following examples use the search page (`store/blocks/search/`) and the home page (`store/blocks/home/`). The file names can vary depending on your theme.

#### Banners

```json
{
  "vtex-ads-banner#search-top": {
    "props": {
      "placementName": "site_search_top_banner",
      "size": "1280x176",
      "sizeMobile": "634x300"
    }
  },
  "store.search": {
    "blocks": ["vtex-ads-banner#search-top", "search-result-layout"]
  }
}
```

#### Sponsored products

The shelf blocks reuse the product card and the carousel of your theme. They need the `list-context.product-list-static`, `slider-layout`, and `product-summary.shelf` blocks.

```json
{
  "list-context.product-list-static#vtex-ads": {
    "blocks": ["product-summary.shelf#product-custom-ads"],
    "children": ["slider-layout#vtex-ads"]
  },
  "vtex-ads-shelf#search-middle": {
    "blocks": [
      "rich-text#vtex-ads-sponsored-title",
      "list-context.product-list-static#vtex-ads"
    ],
    "props": {
      "placementName": "site_search_topproduct",
      "quantity": 10
    }
  },
  "store.search": {
    "blocks": ["vtex-ads-shelf#search-middle", "search-result-layout"]
  }
}
```

#### Sponsored brands

```json
{
  "list-context.product-list-static#vtex-ads": {
    "blocks": ["product-summary.shelf#product-custom-ads"],
    "children": ["slider-layout#vtex-ads"]
  },
  "vtex-ads-sponsored-brands#search-top": {
    "blocks": ["list-context.product-list-static#vtex-ads"],
    "props": {
      "placementName": "site_search_top_sb",
      "size": "450x225",
      "sizeMobile": "450x150",
      "hideHeader": true
    }
  },
  "store.search": {
    "blocks": ["vtex-ads-sponsored-brands#search-top", "search-result-layout"]
  }
}
```

#### Story ads

The `vtex-ads-stories` block renders the `<vtex-ads-story-carousel>` element of the `@vtex/ads-stories` package. It requests the **Story** ads of a placement, shows them in a carousel with a player, sends the impression, view, and click events, and adds items to the cart or removes them from the cart in your store. For details about how the carousel and the player behave, see [VTEX Ads Stories Package Quickstart](https://developers.vtex.com/docs/guides/vtex-ads-stories-package-quickstart).

Place the block inside a `flex-layout.row`. The row gives the carousel the width of your store content. Without it, the carousel takes the full width of the screen.

```json
{
  "vtex-ads-stories#home": {
    "props": {
      "placement": "home_stories"
    }
  },
  "flex-layout.row#vtex-ads-stories": {
    "children": ["vtex-ads-stories#home"]
  },
  "store.home": {
    "blocks": ["flex-layout.row#vtex-ads-stories"]
  }
}
```

### Step 5: Notify events and conversions

To track product impression and view events, add the `vtex-ads-pixel-event` block as a child of the product card:

```json
{
  "product-summary.shelf": {
    "children": [
      "vtex-ads-pixel-event",
      "product-summary-image",
      "product-summary-name",
      "product-summary-price"
    ]
  }
}
```

To track conversions, add the `vtex-ads-conversion` block to the order placed page, in the `store/blocks/orderplaced.jsonc` file:

```json
{
  "store.orderplaced": {
    "blocks": ["order-placed", "vtex-ads-conversion"]
  }
}
```

> ⚠️ Before you add the `vtex-ads-conversion` block, consult **VTEX Support** to confirm that you need it in your integration.

### Advanced configuration

#### Block props

The following table describes the props for the ad display blocks:

| Prop name | Type | Description | Default value | Block name |
| :--- | :--- | :--- | :--- | :--- |
| `active` | `boolean` | Shows the block when `true` and hides it when `false`. | `true` | `vtex-ads-banner`, `vtex-ads-shelf`, `vtex-ads-products`, `vtex-ads-sponsored-brands`, `vtex-ads-stories` |
| `placementName` | `string` | Placement name for the ad region. Registering it on the **VTEX Ads** platform is optional. | `banner` in the **Site Editor**. If omitted in theme code, `placement_banner_default`. | `vtex-ads-banner` |
| `placementName` | `string` | Placement name for the ad region. Registering it on the **VTEX Ads** platform is optional. | `products` in the **Site Editor**. If omitted in theme code, `placement_product_default`. | `vtex-ads-shelf` |
| `placementName` | `string` | Placement name for the ad region. Registering it on the **VTEX Ads** platform is optional. | `products` in the **Site Editor**. If omitted in theme code, `placement_product_default`. | `vtex-ads-products` |
| `placementName` | `string` | Placement name for the ad region. Registering it on the **VTEX Ads** platform is optional. | `placement_sb_default` in the **Site Editor**. If omitted in theme code, `placement_sponsored_brand_default`. | `vtex-ads-sponsored-brands` |
| `size` | `string` | Media size registered in the **VTEX Ads** platform. | `banner` for `vtex-ads-banner`; none for `vtex-ads-sponsored-brands` | `vtex-ads-banner`, `vtex-ads-sponsored-brands` |
| `sizeMobile` | `string` | Media size for mobile devices registered in the **VTEX Ads** platform. If you omit it, the block uses `size`. | None | `vtex-ads-banner`, `vtex-ads-sponsored-brands` |
| `quantity` | `number` | Number of ads to request. | `1` for banners and `20` for sponsored products | `vtex-ads-banner`, `vtex-ads-shelf`, `vtex-ads-products` |
| `quantity` | `number` | Maximum number of sponsored products to display from a sponsored brand ad. | `20` | `vtex-ads-sponsored-brands` |
| `categoryName` | `string` | Category name to force on pages that have no category context. Use it only in special cases. | None | `vtex-ads-banner`, `vtex-ads-shelf`, `vtex-ads-products`, `vtex-ads-sponsored-brands` |
| `hideHeader` | `boolean` | Hides the header of the block. | `false` | `vtex-ads-sponsored-brands` |
| `hideLogo` | `boolean` | Hides the advertiser logo. | `false` | `vtex-ads-sponsored-brands` |
| `hideHeadline` | `boolean` | Hides the ad headline. | `false` | `vtex-ads-sponsored-brands` |
| `hideDescription` | `boolean` | Hides the ad description. | `false` | `vtex-ads-sponsored-brands` |
| `hideBrandName` | `boolean` | Hides the advertiser brand name. | `false` | `vtex-ads-sponsored-brands` |
| `template` | `string` | Applies the `rounded` template. `rounded` is the only supported value. | None | `vtex-ads-sponsored-brands` |

#### `vtex-ads-stories` props

The following table describes the props for the `vtex-ads-stories` block:

| Prop name | Type | Description | Default value |
| :--- | :--- | :--- | :--- |
| `placement` | `string` | **Story** placement name of your choice. Registering it on the **VTEX Ads** platform is optional. | `home_stories` |
| `quantity` | `number` | Number of **Story** ads to request. | `8` |
| `slideDuration` | `number` | Time, in milliseconds, that each **Story** stays highlighted. Use `0` to turn off the automatic advance. | `5000` |
| `inactiveAutoplay` | `boolean` | When `true`, **Story** ads that aren't highlighted also play their video, muted. | `false` |
| `hydration` | `string` | Use `"none"` to skip the request for price and availability. If you omit it, the block reads them from **Intelligent Search**. | None |
| `appearance` | `object` | Colors, font, and corners of the carousel. Editable in the **Site Editor**. Empty fields keep the default. | None |

The `appearance` object has the following props:

| Prop name | Type | Description | Default value |
| :--- | :--- | :--- | :--- |
| `fontFamily` | `string` | Font of all text. If empty, the carousel uses the font of your store. | Inherited |
| `colorText` | `string` | Color of the text outside the video, such as the product panel. | Inherited (`#242424` in the open panel) |
| `colorMuted` | `string` | Secondary color, used for the "from" price and the disabled add to cart button. | `#6b6b6b` |
| `colorSurface` | `string` | Background of the product panel, the view product button, and the area behind a single **Story**. | `#fff` (`#fafafa` behind a single card) |
| `colorAccent` | `string` | Color of the buttons in the product panel. | `#1b75a8` |
| `colorAccentContrast` | `string` | Color of the text on the add to cart button. | `#fff` |
| `radius` | `string` | Corner radius with a unit, such as `20px`. Use `0px` for square cards, pills, and buttons. | `20px` on cards, `16px` on pills, and fully round on buttons |

## Customization

To apply CSS customizations in this and other blocks, follow the instructions in the recipe [Using CSS Handles for store customization](https://developers.vtex.com/docs/guides/vtex-io-documentation-using-css-handles-for-store-customization).

The following table lists the available CSS handles:

| CSS Handles |
| :--- |
| `banner-container` |
| `banner-image` |
| `banner-item` |
| `shelf-container` |
| `sponsored-products-container` |
| `sponsored-brands-container` |
| `sponsored-brands-header` |
| `sponsored-brands-header-container` |
| `sponsored-brands-header-content` |
| `sponsored-brands-header-headline` |
| `sponsored-brands-header-description` |
| `sponsored-brands-header-button` |
| `sponsored-brands-content` |
| `sponsored-brands-label-container` |
| `sponsored-brands-label-text` |
| `sponsored-brands-logo-container` |
| `sponsored-brands-logo` |
| `sponsored-brands-banner-container` |
| `sponsored-brands-products-container` |
| `sponsored-brands-banner-image` |
| `sponsored-brands-banner-item` |
| `stories-container` |
| `product-pixel-event` |
| `product-tag-label` |

In addition to CSS handles, you can style the `vtex-ads-stories` block with CSS variables set on the `stories-container` handle, such as `--vtex-ads-story-color-accent` and `--vtex-ads-story-radius`.
