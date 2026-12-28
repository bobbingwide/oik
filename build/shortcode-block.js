/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/oik-shortcode/bw_shortcodes.js"
/*!********************************************!*\
  !*** ./src/oik-shortcode/bw_shortcodes.js ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bw_shortcodes: () => (/* binding */ bw_shortcodes),
/* harmony export */   bw_shortcodes_attrs: () => (/* binding */ bw_shortcodes_attrs),
/* harmony export */   getAttributes: () => (/* binding */ getAttributes)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/** 
 * Defines generic oik shortcodes
 *
 * The generic oik shortcode block allows the user to select the shortcode from a list of shortcodes.
 * After selection the set of parameters for the shortcode is defined.
 * And the appropriate fields created.
 * 
 * I stil have very little idea how this should work!
 * 
 * 
 * @copyright (C) Copyright Bobbing Wide 2018,2021
 * @author Herb Miller @bobbingwide
 
 */


const postTypeParmValues = {
  post: "Post",
  page: "Page",
  attachment: "Attachment",
  custom: "Custom"
};
const bw_post_attrs = {};
const bw_page_attrs = {};
const bw_posts_attrs = {
  post_type: postTypeParmValues
};
const bw_pages_attrs = {
  post_type: postTypeParmValues
};
const bw_shortcodes_inline = {
  bw_post: "bw_post",
  bw_posts: "bw_posts",
  bw_page: "bw_page",
  bw_pages: "bw_pages",
  oik: "Spells out the oik backronym"
};

//const bw_shortcode_description =

/**
 * Here I'm going to filter out all of the shortcodes that return JavaScript / jQuery that would not work properly when
 * Server Side Rendered or already have a block associated with them.
 *
 */

const bw_shortcodes = {
  //,"api":"Simple API link","apiref":"&nbsp;"
  //,"apis":"Link to API definitions"
  //,"artisteer":"Styled form of Artisteer"
  //,"audio":"Displays uploaded audio file as an audio player"
  //,"bbboing":"Obfuscate some text but leave it readable, apparently"
  //,"bing":"Styled form of bing - simplified"
  //,"blocks":"Create links to related blocks"
  //,"bob":"Styled form of bob - simplified"
  //,"bp":"Styled form of BuddyPress"
  //,"bw":"Expand to the logo for Bobbing Wide"
  //,"bw_abbr":"Format an abbreviation"
  //,"bw_accordion":"Display posts in an accordion"
  //,"bw_acronym":"Format an acronym"
  //,"bw_action":"bw_shortcode_event"
  //"bw_address":"Display the address"
  "bw_admin": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display the Admin contact name", "oik"),
  "bw_alt_slogan": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Alternative slogan", "oik")
  //,"bw_api":__("Dynamic API syntax help"
  //,"bw_archive":__("Display category archives"
  //,"bw_attachments":__("List attachments with links"
  //,"bw_autop":"Dynamically re-enable\/disable automatic paragraph generation"
  //,"bw_background":"Use attached image as the background"
  //,"bw_block":"Format an Artisteer block"
  //,"bw_blockquote":"Format a blockquote"
  //,"bw_blog":"Select blog to process"
  //,"bw_blogs":"List blogs using bw_pages style display"
  //,"bw_bookmarks":"List bookmarks"
  ,
  "bw_business": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display your Business name", "oik")
  //,"bw_button":__("Show a link as a button","oik")
  //,"bw_cite":"Cite a blockquote"
  //,"bw_code":"Display the help and syntax for a shortcode"
  //,"bw_codes":"Display the currently available shortcodes"
  ,
  "bw_company": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Company name", "oik"),
  "bw_contact": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Primary contact name", "oik"),
  "bw_contact_button": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Contact form button", "oik")
  //,"bw_contact_form":"Display a contact form for the specific user"
  ,
  "bw_copyright": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Format a Copyright statement", "oik")
  //,"bw_count":"Count posts for the selected post type"
  //,"bw_countdown":"Countdown timer"
  // ,"bw_crumbs":"Display breadcrumbs"
  // ,"bw_css":"Add internal CSS styling"
  // ,"bw_csv":"Display CSV data in a table or list"
  // ,"bw_cycle":"Display pages using jQuery cycle"
  // ,"bw_dash":"Display a dash icon"
  ,
  "bw_directions": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display a 'Google directions' button.", "oik"),
  "bw_domain": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display the domain name", "oik")
  //,"bw_eblock":"end a [bw_block]"
  // ,"bw_editcss":"Edit Custom CSS file button"
  ,
  "bw_email": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Email primary contact (formal)", "oik"),
  "bw_emergency": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Emergency telephone number", "oik")
  //,"bw_facebook":"Facebook link"
  ,
  "bw_fax": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Fax number", "oik")
  //,"bw_field":"Format custom fields without labels"
  // ,"bw_fields":"Format custom fields, with labels"
  // ,"bw_flickr":"Flickr link"
  // ,"bw_follow_me":"Display defined social media follow me links"
  ,
  "bw_formal": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Formal company name", "oik"),
  "bw_geo": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Latitude and Longitude", "oik")
  //,"bw_geshi":"Generic Syntax Highlighting"
  // ,"bw_google":"Google+ link"
  // ,"bw_google-plus":"Google+ link"
  // ,"bw_google_plus":"Google+ link"
  // ,"bw_googleplus":"Google+ link"
  // ,"bw_graphviz":"Display a GraphViz diagram"
  // ,"bw_group":"Display summary of selected items"
  // ,"bw_iframe":"Embed a page in an iframe"
  // ,"bw_images":"Display attached images"
  // ,"bw_instagram":"Follow me on Instagram"
  // ,"bw_jq":"Perform a jQuery method"
  //,"bw_link":"Display a link to a post."
  //,"bw_linkedin":"Follow me on LinkedIn"
  // ,"bw_list":"Simple list of pages\/posts or custom post types"
  ,
  "bw_login": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display the login form or protected content", "oik"),
  "bw_loginout": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display the Login or Logout link", "oik"),
  "bw_logo": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display the company logo", "oik"),
  "bw_mailto": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Mailto (inline)", "oik"),
  "bw_mob": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Mobile phone number (inline)", "oik"),
  "bw_mobile": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Mobile phone number (block)", "oik"),
  "bw_more": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Read more button to progressively reveal content", "oik")
  //,"bw_mshot":"bw_shortcode_event"
  //,"bw_navi":"Simple paginated list"
  //,"bw_new":"Display a form to create a new post"
  //,"bw_option":"Display the value of an option field"
  // ,"bw_otd":"Display 'On this day' in history related content "
  // ,"bw_page":"Add page button"
  // ,"bw_pages":"Display page thumbnails and excerpts as links"
  ,
  "bw_parent": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display a link back to the parent page", "oik"),
  "bw_pdf": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display attached PDF files", "oik")
  //,"bw_picasa":"Follow me on Picasa"
  // ,"bw_pinterest":"Follow me on Pinterest"
  // ,"bw_plug":"Show plugin information"
  // ,"bw_popup":"Display a popup after a timed delay"
  ,
  "bw_portfolio": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display matched portfolio files", "oik")
  //,"bw_post":"Add Post button"
  // ,"bw_posts":"Display posts"
  ,
  "bw_power": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Powered by WordPress", "oik")
  //,"bw_qrcode":"Display an uploaded QR code image"
  ,
  "bw_register": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Display a link to the Registration form, if Registration is enabled", "oik")
  //,"bw_related":"Display related content"
  //,"bw_rpt":"bw_shortcode_event"
  // ,"bw_rwd":"Dynamically generate oik responsive web design CSS classes"
  // ,"bw_search":"Display search form"
  // ,"bw_show_googlemap":"Show Google map [bw_show_googlemap]"
  ,
  "bw_skype": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Skype name", "oik"),
  "bw_slogan": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Primary slogan", "oik")
  //,"bw_table":"Display custom post data in a tabular form"
  // ,"bw_tabs":"Display posts in tabbed blocks"
  ,
  "bw_tel": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Telephone number (inline)", "oik"),
  "bw_telephone": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Telephone number (block)", "oik")
  //,"bw_terms":"Display taxonomy terms links"
  //,"bw_testimonials":"Display testimonials"
  // ,"bw_text":"bw_shortcode_event"
  // ,"bw_thumbs":"List pages as fluid thumbnail links"
  // ,"bw_tides":"Display times and tides for a UK location"
  // ,"bw_tree":"Simple tree of pages\/posts or custom post types"
  // ,"bw_twitter":"Follow me on Twitter"
  // ,"bw_user":"Display information about a user"
  // ,"bw_users":"Display information about site users"
  //,"bw_video":"Display the video specified (url=) or attached videos"
  ,
  "bw_wpadmin": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Site: link to wp-admin", "oik")
  //,"bw_wtf":"WTF"
  // ,"bw_youtube":"Follow me on YouTube"
  // ,"bwtrace":"Trace facility form"
  // ,"caption":"Display the caption for an image. Standard WordPress shortcode"
  // ,"classes":"Link to class definitions"
  ,
  "clear": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Clear divs ", "oik")
  //,"clone":"Display the clone tree\/form for a post"
  // ,"cloned":"Display clones of this content"
  // ,"codes":"Create links to related shortcodes"
  // ,"content":"bw_shortcode_event"
  // ,"contents":"bw_shortcode_event"
  // ,"cookies":"Display table of cookies, by category"
  // ,"div":"start a &lt;div&gt; tag"
  // ,"diy":"A sample Do It Yourself shortcode"
  // ,"download_cart":"Show the shopping cart"
  // ,"download_checkout":"Show the checkout form"
  // ,"download_discounts":"Show available discount codes"
  // ,"download_history":"Show user's download history"
  // ,"downloads":"Show downloads list \/ grid "
  // ,"drupal":"bw_shortcode_event"
  // ,"edd_downloads":"edd_downloads_query"
  // ,"edd_login":"Display the login form, if not already logged in"
  // ,"edd_price":"Display the download's price"
  // ,"edd_profile_editor":"User profile editor"
  // ,"edd_receipt":"Display purchase receipt"
  // ,"edd_register":"Display the registration form, if not already logged in."
  // ,"ediv":"end a &lt;div&gt; with &lt;\/div&gt;"
  // ,"embed":"Embed media"
  // ,"etag":"End a tag started with [stag]"
  // ,"file":"Display reference for a file"
  // ,"files":"Link to files definitions"
  // ,"footer_childtheme_link":"Display link to child theme, if defined"
  // ,"footer_copyright":"Display copyright notice"
  // ,"footer_genesis_link":"Display link to the Genesis Framework."
  // ,"footer_home_link":"genesis_footer_home_link_shortcode"
  // ,"footer_loginout":"Display link to WordPress."
  // ,"footer_site_title":"genesis_footer_site_title_shortcode"
  // ,"footer_studiopress_link":"Display link to StudioPress."
  // ,"footer_wordpress_link":"Display link to WordPress."
  // ,"gallery":"Display the attached images in a gallery"
  // ,"getnivo":"&nbsp;","getoik":"&nbsp;"
  // ,"github":"Link to GitHub"
  // ,"gpslides":"Display a Slideshow Gallery Pro slideshow"
  // ,"guts":"bw_shortcode_event"
  // ,"hook":"bw_shortcode_event"
  // ,"hooks":"Link to hook definitions"
  // ,"lartisteer":"Link to Artisteer "
  // ,"lazy":"Link to definition of lazy"
  // ,"lbp":"Link to BuddyPress"
  // ,"lbw":"Link to Bobbing Wide sites"
  // ,"ldrupal":"Link to drupal.org"
  // ,"loik":"Link to [oik]-plugins"
  // ,"loikeu":"Link to oik-plugins.eu"
  // ,"loikp":"Link to oik-plugins.com"
  // ,"loikuk":"&nbsp;","lssc":"&nbsp;"
  // ,"lwp":"Link to WordPress.org"
  // ,"lwpms":"Link to WordPress Multi Site"
  // ,"md":"Format Markdown"
  // ,"ngslideshow":"NextGen gallery slideshow"
  // ,"nivo":"Display the nivo slideshow for attachments or other post types."
  // ,"oik":"Expand to the logo for oik"
  // ,"oik_edd_apikey":"get API key form for EDD"
  // ,"oikp_download":"Produce a download button for a plugin"
  // ,"oikth_download":"Produce a download button for a theme"
  // ,"parsed_source":"bw_shortcode_event"
  ,
  "paypal": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Paypal shortcodes", "oik")
  //,"playlist":"Playlist"
  // ,"post_author":"Display post author name"
  // ,"post_author_link":"Display post author link"
  // ,"post_author_posts_link":"Display link to author's posts"
  // ,"post_categories":"Display category links list"
  // ,"post_comments":"Display link to post comments"
  // ,"post_date":"Display post publication date"
  // ,"post_edit":"Display edit post link"
  // ,"post_modified_date":"Display post last modified date"
  // ,"post_modified_time":"Display post last modified time"
  // ,"post_tags":"Display tag links list"
  // ,"post_terms":"Display linked post taxonomy terms list"
  // ,"post_time":"Display post publication time"
  // ,"purchase_collection":"Display a purchase collection link"
  // ,"purchase_history":"Show user's purchase history"
  // ,"purchase_link":"Display purchase button"
  // ,"s05":"Star rating 0 of 5"
  // ,"s15":"Star rating 1 of 5"
  // ,"s25":"Star rating 2 of 5"
  // ,"s35":"Star rating 3 of 5"
  // ,"s45":"Star rating 4 of 5"
  // ,"s55":"Star rating 5 of 5 "
  // ,"sdiv":"Start a div"
  // ,"sediv":"Start and end a div"
  // ,"smart":"Link to definition of smart"
  // ,"stag":"Start a tag"
  // ,"video":"Embed video files"
  // ,"wp":"Display a styled form of WordPress. "
  // ,"wp_caption":"Display the caption for an image. Standard WordPress shortcode",
  //,"wpms":"Styled form of WordPress Multi Site"
  ,
  "OIK": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Spells out the oik backronym", "oik")
};
let bw_shortcodes_attrs = {
  bw_post: bw_post_attrs,
  bw_posts: bw_posts_attrs,
  bw_page: bw_page_attrs,
  bw_pages: bw_pages_attrs
};


/**
 * Returns shortcode's attributes	
 *
 * @param string shortcode name e.g. bw_posts
 * @return array attributes for the shortcode
 */
function getAttributes(shortcode) {
  console.log(shortcode);
  var attributes = null;
  if ((0,lodash__WEBPACK_IMPORTED_MODULE_1__.has)(bw_shortcodes_attrs, shortcode)) {
    attributes = (0,lodash__WEBPACK_IMPORTED_MODULE_1__.get)(bw_shortcodes_attrs, shortcode);
    console.log(attributes);
  } else {
    console.log("Not set");
  }
  return attributes;
}
function getShortcodes() {
  return;
}


/***/ },

/***/ "./src/oik-shortcode/index.js"
/*!************************************!*\
  !*** ./src/oik-shortcode/index.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.scss */ "./src/oik-shortcode/style.scss");
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./editor.scss */ "./src/oik-shortcode/editor.scss");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! clsx */ "./node_modules/clsx/dist/clsx.mjs");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_server_side_render__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/server-side-render */ "@wordpress/server-side-render");
/* harmony import */ var _wordpress_server_side_render__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_wordpress_server_side_render__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var _bw_shortcodes__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./bw_shortcodes */ "./src/oik-shortcode/bw_shortcodes.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/**
 * Implements the oik shortcodes block
 *
 * A block that allows selection of a number of shortcodes
 * and behaves a little like the shortcodes dialog.
 *
 * Version 1 will just do the shortcodes that don't require parameters except possibly
 * - alt=0|1
 * - tag=div|span
 *
 *
 * @copyright (C) Copyright Bobbing Wide 2018-2021
 * @author Herb Miller @bobbingwide
 */











//import GenericAttrs from './GenericAttrs';

/**
 * Register the oik/shortcode-block block
 * 
 * registerBlockType is a function which takes the name of the block to register
 * and an object that contains the properties of the block.
 * Some of these properties are objects and others are functions
 */

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_4__.registerBlockType)(
// Namespaced, hyphens, lowercase, unique name
'oik/shortcode-block', {
  edit: props => {
    const {
      attributes,
      setAttributes,
      instanceId,
      focus,
      isSelected
    } = props;
    const {
      textAlign,
      label
    } = props.attributes;
    const blockProps = (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_5__.useBlockProps)({
      className: (0,clsx__WEBPACK_IMPORTED_MODULE_3__["default"])({
        [`has-text-align-${textAlign}`]: textAlign
      })
    });
    const onChangeContent = value => {
      setAttributes({
        content: value
      });
    };
    const onChangeParameters = value => {
      setAttributes({
        parameters: value
      });
    };
    const onChangeShortcode = value => {
      attributes = (0,_bw_shortcodes__WEBPACK_IMPORTED_MODULE_10__.getAttributes)(value);
      setAttributes({
        shortcode: value
      });
    };
    function onChangeAttr(key, value) {
      //var nextAttributes = {};
      //nextAttributes[ key ] = value;
      //setAttributes( nextAttributes );
      setAttributes({
        [key]: value
      });
    }
    ;

    /*
    				<GenericAttrs value={attributes.shortcode} />
    */
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_wordpress_element__WEBPACK_IMPORTED_MODULE_8__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_5__.InspectorControls, {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_7__.PanelBody, {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_7__.SelectControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Shortcode", "oik"),
            value: attributes.shortcode,
            options: (0,lodash__WEBPACK_IMPORTED_MODULE_9__.map)(_bw_shortcodes__WEBPACK_IMPORTED_MODULE_10__.bw_shortcodes, (key, label) => ({
              value: label,
              label: label + ' - ' + key
            })),
            onChange: (0,lodash__WEBPACK_IMPORTED_MODULE_9__.partial)(onChangeAttr, 'shortcode')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_7__.TextareaControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Parameters", "oik"),
            value: attributes.parameters,
            placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Enter your shortcode parameters", "oik"),
            onChange: onChangeParameters,
            rows: "1"
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_7__.TextareaControl, {
            label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Content", "oik"),
            value: attributes.content,
            placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Enter your shortcode content", "oik"),
            onChange: onChangeContent
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)("div", {
        ...blockProps,
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)((_wordpress_server_side_render__WEBPACK_IMPORTED_MODULE_6___default()), {
          block: "oik/shortcode-block",
          attributes: attributes
        })
      })]
    });
  },
  /**
   * We intend to render this dynamically. The content created by the user
   * is stored in the content attribute. 
   * 
   */
  save({
    attributes
  }) {
    return null;
  }
}));

/***/ },

/***/ "./src/oik-shortcode/editor.scss"
/*!***************************************!*\
  !*** ./src/oik-shortcode/editor.scss ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/oik-shortcode/style.scss"
/*!**************************************!*\
  !*** ./src/oik-shortcode/style.scss ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "lodash"
/*!*************************!*\
  !*** external "lodash" ***!
  \*************************/
(module) {

module.exports = window["lodash"];

/***/ },

/***/ "@wordpress/block-editor"
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
(module) {

module.exports = window["wp"]["blockEditor"];

/***/ },

/***/ "@wordpress/blocks"
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
(module) {

module.exports = window["wp"]["blocks"];

/***/ },

/***/ "@wordpress/components"
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
(module) {

module.exports = window["wp"]["components"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["element"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

/***/ },

/***/ "@wordpress/server-side-render"
/*!******************************************!*\
  !*** external ["wp","serverSideRender"] ***!
  \******************************************/
(module) {

module.exports = window["wp"]["serverSideRender"];

/***/ },

/***/ "./node_modules/clsx/dist/clsx.mjs"
/*!*****************************************!*\
  !*** ./node_modules/clsx/dist/clsx.mjs ***!
  \*****************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   clsx: () => (/* binding */ clsx),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function r(e){var t,f,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(f=r(e[t]))&&(n&&(n+=" "),n+=f)}else for(f in e)e[f]&&(n&&(n+=" "),n+=f);return n}function clsx(){for(var e,t,f=0,n="",o=arguments.length;f<o;f++)(e=arguments[f])&&(t=r(e))&&(n&&(n+=" "),n+=t);return n}/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (clsx);

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		var getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"shortcode-block": 0,
/******/ 			"./style-shortcode-block": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				Object.assign(__webpack_require__.m, moreModules);
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(chunkId of chunkIds) {
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkoik"];
/******/ 		if(!Array.isArray(chunkLoadingGlobal)) chunkLoadingGlobal = globalThis["webpackChunkoik"] = [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(0, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(0, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["./style-shortcode-block"], () => (__webpack_require__("./src/oik-shortcode/index.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=shortcode-block.js.map