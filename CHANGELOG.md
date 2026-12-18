# Changelog

## [Unreleased]

## [0.2.5] - 2026-12-18

### Fixed

- Conversion tracking no longer searches the Master Data `CL` entity by email from the storefront. Since Master Data made PII fields private, that request fails with 403 for shoppers who are not logged in. The conversion now sends the session profile id as `user_id`, or the hashed email when there is no logged-in shopper, as it already did when the search failed. The shopper's email is no longer written to the browser console.

## [0.2.4] - 2026-12-09

### Changed

- Updated `@vtex/ads-stories` to `1.0.0`, its first stable release. The Story product card and player now show the product's name and image from the Intelligent Search request, with placeholders while it runs.

## [0.2.3] - 2026-12-07

### Added

- `docs/README.md`, the app documentation rendered on the Developers Portal. It covers installation, the available blocks, and the `vtex-ads-stories` block, including the Story enablement requirement, props, appearance options, and CSS handles.

### Changed

- Release to publish the app documentation on the Developers Portal. No code changes.

## [0.2.2] - 2026-12-03

### Fixed

- Republish of 0.2.1, whose publish did not complete, with the same code.

## [0.2.1] - 2026-12-03

### Changed

- Updated `@vtex/ads-stories` to `0.10.1`.

## [0.2.0] - 2026-11-26

### Added

- `vtex-ads-stories` block: the VTEX Ads Stories carousel (`@vtex/ads-stories`), with add and remove from cart through `vtex.order-items`, a `stories-container` CSS handle, and Site Editor fields for the placement, quantity, timing, active state and appearance (colors, font and corner radius).

## [0.1.0] - 2026-10-16

### Added

- View events for sponsored products (`vtex-ads-pixel-event` and `product-sponsored-tag`), measured on the product card.

### Changed

- View events follow the IAB viewability standard recommended by VTEX Ads: at least 50% of the ad on screen for at least 1 continuous second, with the page visible. Observation starts when the ad renders instead of after the first scroll or mouse move, so ads seen without any interaction are counted.
- Sponsored product impressions no longer wait for a scroll or mouse move before being sent.
- Banner and Sponsored Brands impressions are sent once per rendered ad. Sponsored Brands impressions are only sent when the ad is rendered on the page.

### Fixed

- Ad events fired before the `VtexRCMacIdv7` cookie exists are sent once it is created, instead of being dropped: each retry now reads the session id again. Banner and Sponsored Brands events use the same retry.

## [0.0.1] - 2025-09-17

## [4.0.0] - 2025-09-03

## [3.0.4] - 2025-09-03

## [3.0.3] - 2025-09-03

## [3.0.2] - 2025-09-03

## [3.0.1] - 2025-08-25

## [3.0.0] - 2025-08-12

## [2.0.34] - 2025-08-12

## [2.0.33] - 2025-08-06

## [2.0.32] - 2025-07-14

## [2.0.31] - 2025-05-31

## [2.0.30] - 2025-05-31

## [2.0.29] - 2025-05-31

## [2.0.28] - 2025-05-31

## [2.0.27] - 2025-05-31

## [2.0.26] - 2025-04-29

## [2.0.25] - 2025-04-29

## [2.0.24] - 2025-04-08

## [2.0.23] - 2025-04-02

## [2.0.22] - 2024-10-10

- Add alternative SKU origin

## [2.0.21] - 2024-09-27

## [2.0.20] - 2024-09-25

- Fallback for product sku

## [2.0.19] - 2024-09-13

- Fix NewtailMediaSearch on category pages
-

## [2.0.18] - 2024-09-13

- Fix missing default active props

## [2.0.17] - 2024-09-11

- Toggle active placementt
- More debug points
- update doc
- Improvement handle category name

## [2.0.16] - 2024-08-29

- Remove all default values

## [2.0.15] - 2024-08-29

- Add new props on VTEX Ads search
- Debug mode improvements

## [2.0.14] - 2024-08-29

- Debug mode improvements

## [2.0.13] - 2024-08-29

- Add debug mode
- Remove default vale for desktop size banner

## [2.0.12] - 2024-08-23

## [2.0.11] - 2024-08-21

- Change default props slider layout
- Fix sintaxe error(vtex) on pixel

## [2.0.10] - 2024-08-16

- improve resquest body - category name override

## [2.0.9] - 2024-08-16

- Home context with category home when banner ads
- Ad size for mobile
- Declare category name for without context page

## [2.0.8] - 2024-08-05

- Home context
- CSS for multiple banners

## [2.0.7] - 2024-07-10

## [2.0.6] - 2024-07-09

## [2.0.5] - 2024-06-26

## [2.0.4] - 2024-06-26

## [2.0.3] - 2024-06-25

## [2.0.2] - 2024-06-21

- Adicionando Newtail Search

## [2.0.1] - 2024-06-17

- Change publisher ID

## [2.0.0] - 2024-06-17

## [1.0.1] - 2024-05-31

### Added

- v1.0.0 Update do Newtail configs

## [0.0.1]

Primeira versão com todos eventos funcionado
