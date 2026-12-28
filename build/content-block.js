/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/oik-content/SelectTextControlCombo.js"
/*!***************************************************!*\
  !*** ./src/oik-content/SelectTextControlCombo.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SelectTextControlCombo: () => (/* binding */ SelectTextControlCombo)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");

/**
 * Implements a Select Control / Text control combo where the
 * text value overrides the option(s) selected from the SelectControl.
 *
 *
 * @copyright (C) Copyright Bobbing Wide 2020
 * @author Herb Miller @bobbingwide
 */

const {
  Component,
  Fragment
} = wp.element;
const {
  SelectControl,
  TextControl
} = wp.components;
class SelectTextControlCombo extends Component {
  constructor() {
    super(...arguments);
  }
  renderSelect(props) {
    //var options = formats.map((format) => this.formatsOption(format));
    var custom_label = `Custom value: ${this.props.label}`;
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(SelectControl, {
        label: this.props.label,
        value: this.props.value,
        options: this.props.options,
        onChange: this.props.onChange
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(TextControl, {
        label: custom_label,
        hideLabelFromVision: true,
        value: this.props.value,
        onChange: this.props.onChange
      })]
    });
  }

  /**
   * Map the format_option to a select list option
   *
   * @param format
   * @returns {{label: *, value: *}}
   */
  formatOption(format) {
    return {
      value: format.value,
      label: format.label
    };
  }
  render() {
    return this.renderSelect();
  }
}

/***/ },

/***/ "./src/oik-content/attributes.js"
/*!***************************************!*\
  !*** ./src/oik-content/attributes.js ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   order: () => (/* binding */ order),
/* harmony export */   orderby: () => (/* binding */ orderby),
/* harmony export */   shortcode_attributes: () => (/* binding */ shortcode_attributes)
/* harmony export */ });
const {
  __
} = wp.i18n;
const shortcode_attributes = {
  shortcode: {
    type: 'string',
    default: ''
  },
  parameters: {
    type: 'string',
    default: ''
  },
  post_type: {
    type: 'string',
    default: ''
  },
  // post_parent = ., 0, ID null
  post_parent: {
    type: 'string',
    default: ''
  },
  // number_posts = -1, 1->100
  numberposts: {
    type: 'integer',
    default: 10
  },
  // orderby =
  orderby: {
    type: 'string',
    default: 'date'
  },
  // order = ASC / DESC
  order: {
    type: 'string',
    default: 'desc'
  },
  format: {
    type: 'string',
    default: 'LIER'
  }

  // categories=
  // category_name=
  // customcategoryname=
  // include
  // exclude
  // offset = null,
  // meta_key
  // meta_value
  // meta_compare
  // post_status
  // id=id1,id2

  // posts_per_page
  //
};
const orderby = [{
  label: 'Date',
  value: 'date'
}, {
  label: 'ID',
  value: 'ID'
}, {
  label: 'Title',
  value: 'title'
}, {
  label: 'Parent',
  value: 'parent'
}, {
  label: 'Random',
  value: 'rand'
}, {
  label: 'Menu order',
  value: 'menu_order'
}];
const order = [{
  label: __('Descending order'),
  value: 'desc'
}, {
  label: __('Ascending order'),
  value: 'asc'
}];


/***/ },

/***/ "./src/oik-content/bw_shortcodes.js"
/*!******************************************!*\
  !*** ./src/oik-content/bw_shortcodes.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bw_shortcodes: () => (/* binding */ bw_shortcodes),
/* harmony export */   bw_shortcodes_attrs: () => (/* binding */ bw_shortcodes_attrs),
/* harmony export */   getAttributes: () => (/* binding */ getAttributes)
/* harmony export */ });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/**
 * Defines generic oik shortcodes
 *
 *
 *
 *
 * @copyright (C) Copyright Bobbing Wide 2020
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
  //"bw_admin":"Display the Admin contact name"
  //,"bw_alt_slogan":"Alternative slogan"
  //,"bw_api":"Dynamic API syntax help"
  //,"bw_archive":"Display category archives"
  "bw_attachments": "Attachments - List attachments with links"
  //,"bw_autop":"Dynamically re-enable\/disable automatic paragraph generation"
  //,"bw_background":"Use attached image as the background"
  //,"bw_block":"Format an Artisteer block"
  //,"bw_blockquote":"Format a blockquote"
  //,"bw_blog":"Select blog to process"
  //,"bw_blogs":"List blogs using bw_pages style display"
  //,"bw_bookmarks":"List bookmarks"
  //,"bw_business":"Display your Business name"
  //,"bw_button":"Show a link as a button"
  //,"bw_cite":"Cite a blockquote"
  //,"bw_code":"Display the help and syntax for a shortcode"
  //,"bw_codes":"Display the currently available shortcodes"
  //,"bw_company":"Company name"
  //,"bw_contact":"Primary contact name"
  //,"bw_contact_button":"Contact form button"
  //,"bw_contact_form":"Display a contact form for the specific user"
  //,"bw_copyright":"Format a Copyright statement"
  //,"bw_count":"Count posts for the selected post type"
  //,"bw_countdown":"Countdown timer"
  // ,"bw_crumbs":"Display breadcrumbs"
  // ,"bw_css":"Add internal CSS styling"
  // ,"bw_csv":"Display CSV data in a table or list"
  // ,"bw_cycle":"Display pages using jQuery cycle"
  // ,"bw_dash":"Display a dash icon"
  //,"bw_directions":"Display a 'Google directions' button."
  //,"bw_domain":"Display the domain name"
  //,"bw_eblock":"end a [bw_block]"
  // ,"bw_editcss":"Edit Custom CSS file button"
  //,"bw_email":"Email primary contact (formal)"
  //,"bw_emergency":"Emergency telephone number"
  //,"bw_facebook":"Facebook link"
  //,"bw_fax":"Fax number"
  //,"bw_field":"Format custom fields without labels"
  // ,"bw_fields":"Format custom fields, with labels"
  // ,"bw_flickr":"Flickr link"
  // ,"bw_follow_me":"Display defined social media follow me links"
  //,"bw_formal":"Formal company name"
  //,"bw_geo":"Latitude and Longitude"
  //,"bw_geshi":"Generic Syntax Highlighting"
  // ,"bw_google":"Google+ link"
  // ,"bw_google-plus":"Google+ link"
  // ,"bw_google_plus":"Google+ link"
  // ,"bw_googleplus":"Google+ link"
  // ,"bw_graphviz":"Display a GraphViz diagram"
  // ,"bw_group":"Display summary of selected items"
  // ,"bw_iframe":"Embed a page in an iframe"
  ,
  "bw_images": "Images - Display attached images"
  // ,"bw_instagram":"Follow me on Instagram"
  // ,"bw_jq":"Perform a jQuery method"
  //,"bw_link":"Display a link to a post."
  //,"bw_linkedin":"Follow me on LinkedIn"
  ,
  "bw_list": "List - Simple list of pages\/posts or custom post types"
  //,"bw_login":"Display the login form or protected content"
  //,"bw_loginout":"Display the Login or Logout link"
  //,"bw_logo":"Display the company logo"
  //,"bw_mailto":"Mailto (inline)"
  //,"bw_mob":"Mobile phone number (inline)"
  //,"bw_mobile":"Mobile phone number (block)"
  //,"bw_more":"Read more button to progressively reveal content"
  //,"bw_mshot":"bw_shortcode_event"
  //,"bw_navi":"Simple paginated list"
  //,"bw_new":"Display a form to create a new post"
  //,"bw_option":"Display the value of an option field"
  // ,"bw_otd":"Display 'On this day' in history related content "
  // ,"bw_page":"Add page button"
  ,
  "bw_pages": "Pages - Display page thumbnails and excerpts as links"
  //,"bw_parent":"Display a link back to the parent page"
  ,
  "bw_pdf": "PDFs - Display attached PDF files"
  //,"bw_picasa":"Follow me on Picasa"
  // ,"bw_pinterest":"Follow me on Pinterest"
  // ,"bw_plug":"Show plugin information"
  // ,"bw_popup":"Display a popup after a timed delay"
  //,"bw_portfolio":"Display matched portfolio files"
  //,"bw_post":"Add Post button"

  //
  // bw_posts simply calls bw_list so we only need bw_list really
  // all it does is to set parameters to default to the 10 most recent posts.
  //,"bw_posts":"Display posts"
  //,"bw_power":"Powered by WordPress"
  //,"bw_qrcode":"Display an uploaded QR code image"
  //,"bw_register":"Display a link to the Registration form, if Registration is enabled
  ,
  "bw_related": "Display related content"
  //,"bw_rpt":"bw_shortcode_event"
  // ,"bw_rwd":"Dynamically generate oik responsive web design CSS classes"
  // ,"bw_search":"Display search form"
  // ,"bw_show_googlemap":"Show Google map [bw_show_googlemap]"
  //,"bw_skype":"Skype name"
  //,"bw_slogan":"Primary slogan"
  ,
  "bw_table": "Display custom post data in a tabular form"
  // ,"bw_tabs":"Display posts in tabbed blocks"
  //,"bw_tel":"Telephone number (inline)"
  //,"bw_telephone":"Telephone number (block)"
  //,"bw_terms":"Display taxonomy terms links"
  ,
  "bw_testimonials": "Display testimonials"
  // ,"bw_text":"bw_shortcode_event"
  ,
  "bw_thumbs": "List pages as fluid thumbnail links"
  // ,"bw_tides":"Display times and tides for a UK location"
  ,
  "bw_tree": "Simple tree of pages\/posts or custom post types"
  // ,"bw_twitter":"Follow me on Twitter"
  // ,"bw_user":"Display information about a user"
  // ,"bw_users":"Display information about site users"
  //,"bw_video":"Display the video specified (url=) or attached videos"
  //,"bw_wpadmin":"Site: link to wp-admin"
  //,"bw_wtf":"WTF"
  // ,"bw_youtube":"Follow me on YouTube"
  // ,"bwtrace":"Trace facility form"
  // ,"caption":"Display the caption for an image. Standard WordPress shortcode"
  // ,"classes":"Link to class definitions"
  //,"clear":"Clear divs "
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
  //,"paypal":"Paypal shortcodes"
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
  //,"OIK":"Spells out the oik backronym"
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
  if ((0,lodash__WEBPACK_IMPORTED_MODULE_0__.has)(bw_shortcodes_attrs, shortcode)) {
    attributes = (0,lodash__WEBPACK_IMPORTED_MODULE_0__.get)(bw_shortcodes_attrs, shortcode);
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

/***/ "./src/oik-content/edit.js"
/*!*********************************!*\
  !*** ./src/oik-content/edit.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ Edit)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! clsx */ "./node_modules/clsx/dist/clsx.mjs");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_server_side_render__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/server-side-render */ "@wordpress/server-side-render");
/* harmony import */ var _wordpress_server_side_render__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_server_side_render__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var _bw_shortcodes__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./bw_shortcodes */ "./src/oik-content/bw_shortcodes.js");
/* harmony import */ var _numberposts__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./numberposts */ "./src/oik-content/numberposts.js");
/* harmony import */ var _attributes__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./attributes */ "./src/oik-content/attributes.js");
/* harmony import */ var _formats__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./formats */ "./src/oik-content/formats.js");
/* harmony import */ var _SelectTextControlCombo__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./SelectTextControlCombo */ "./src/oik-content/SelectTextControlCombo.js");
/* harmony import */ var _post_type__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./post_type */ "./src/oik-content/post_type.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/**
 * Implements the edit part of oik/content-block
 *
 * @copyright (C) Copyright Bobbing Wide 2020, 2021
 * @author Herb Miller @bobbingwide
 */















//import { BwQueryControls } from './query_controls';

//import GenericAttrs from './GenericAttrs';


function Edit(props) {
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
  const blockProps = (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.useBlockProps)({
    className: (0,clsx__WEBPACK_IMPORTED_MODULE_1__["default"])({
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
    //attributes = getAttributes( value );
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
  const onChangePostType = value => {
    //attributes = getAttributes( value );
    setAttributes({
      post_type: value
    });
  };
  const onChangePostParent = value => {
    setAttributes({
      post_parent: value
    });
  };
  const onChangeNumberPosts = value => {
    setAttributes({
      numberposts: value
    });
  };
  const onChangeOrderBy = value => {
    setAttributes({
      orderby: value
    });
  };
  const onChangeOrder = value => {
    setAttributes({
      order: value
    });
  };
  const onChangeFormat = value => {
    setAttributes({
      format: value
    });
  };

  /*
                     <GenericAttrs value={attributes.shortcode} />
  */
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_wordpress_element__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_3__.InspectorControls, {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_wordpress_components__WEBPACK_IMPORTED_MODULE_5__.PanelBody, {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_5__.SelectControl, {
          label: "Display",
          value: attributes.shortcode,
          options: (0,lodash__WEBPACK_IMPORTED_MODULE_7__.map)(_bw_shortcodes__WEBPACK_IMPORTED_MODULE_8__.bw_shortcodes, (key, label) => ({
            value: label,
            label: key + ' - ' + label
          })),
          onChange: (0,lodash__WEBPACK_IMPORTED_MODULE_7__.partial)(onChangeAttr, 'shortcode')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_post_type__WEBPACK_IMPORTED_MODULE_13__.PostTypes, {
          value: attributes.post_type,
          onChange: onChangePostType
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_SelectTextControlCombo__WEBPACK_IMPORTED_MODULE_12__.SelectTextControlCombo, {
          label: "Order by",
          value: attributes.orderby,
          options: _attributes__WEBPACK_IMPORTED_MODULE_10__.orderby,
          onChange: onChangeOrderBy
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_5__.SelectControl, {
          label: "Order",
          value: attributes.order,
          options: _attributes__WEBPACK_IMPORTED_MODULE_10__.order,
          onChange: onChangeOrder
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_5__.RangeControl, {
          label: "Number posts",
          value: attributes.numberposts,
          onChange: onChangeNumberPosts,
          min: -1,
          max: 100
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_5__.TextControl, {
          value: attributes.post_parent,
          onChange: onChangePostParent,
          label: "Post Parent"
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_formats__WEBPACK_IMPORTED_MODULE_11__.Formats, {
          value: attributes.format,
          onChange: onChangeFormat
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_5__.TextareaControl, {
          label: "Advanced Parameters",
          value: attributes.parameters,
          placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Enter your advanced shortcode parameters'),
          onChange: onChangeParameters,
          rows: "1"
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
      className: "wp-block-oik-block-shortcode wp-block-shortcode",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_wordpress_components__WEBPACK_IMPORTED_MODULE_5__.SelectControl, {
        label: "Display",
        value: attributes.shortcode,
        options: (0,lodash__WEBPACK_IMPORTED_MODULE_7__.map)(_bw_shortcodes__WEBPACK_IMPORTED_MODULE_8__.bw_shortcodes, (key, label) => ({
          value: label,
          label: key + ' - ' + label
        })),
        onChange: (0,lodash__WEBPACK_IMPORTED_MODULE_7__.partial)(onChangeAttr, 'shortcode')
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("div", {
      ...blockProps,
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)((_wordpress_server_side_render__WEBPACK_IMPORTED_MODULE_4___default()), {
        block: "oik/content-block",
        attributes: attributes
      })
    })]
  });
}

/***/ },

/***/ "./src/oik-content/formats.js"
/*!************************************!*\
  !*** ./src/oik-content/formats.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Formats: () => (/* binding */ Formats)
/* harmony export */ });
/* harmony import */ var _SelectTextControlCombo__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SelectTextControlCombo */ "./src/oik-content/SelectTextControlCombo.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/**
 * Implements a control to represent the format= parameter to the bw_pages shortcode.
 *
 * @copyright (C) Copyright Bobbing Wide 2020
 * @author Herb Miller @bobbingwide
 */

const format_options = [{
  label: 'Link, image, excerpt, read more',
  value: 'LIER'
}, {
  label: 'Link, image',
  value: 'LI'
}, {
  label: 'Link, image, excerpt',
  value: 'LIE'
}, {
  label: 'Image, link',
  value: 'IL'
}, {
  label: 'Image, link, excerpt',
  value: 'ILE'
}, {
  label: 'Link, Image, Date, Author',
  value: 'LI/d/a'
}];

/**
 * Each of the different letters in the format_options value fields has a meaning.
 * It would make sense to help the user to type the right characters when
 * defining a Custom value.
 */
const single_format_options = [{
  label: 'None',
  value: null
}, {
  label: 'Title',
  value: 'T'
}, {
  label: 'Link',
  value: 'L'
}, {
  label: 'Image',
  value: 'I'
}, {
  label: 'Excerpt',
  value: 'E'
}, {
  label: 'Read more',
  value: 'R'
}, {
  label: 'Div',
  value: '/'
}, {
  label: 'Fields',
  value: '_'
}, {
  label: 'Space',
  value: ' '
}, {
  label: 'Content',
  value: 'C'
}, {
  label: 'Categories',
  value: 'c'
}, {
  label: 'Tags',
  value: 't'
}, {
  label: 'Author',
  value: 'a'
}, {
  label: 'Date',
  value: 'd'
}, {
  label: 'Edit',
  value: 'e'
}];
const {
  Component
} = wp.element;


class Formats extends Component {
  constructor() {
    super(...arguments);
    this.state = {
      formats: format_options
    };
  }
  formatsSelect(props) {
    var formats = this.state.formats;
    if (formats) {
      //var options = formats.map((format) => this.formatsOption(format));
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SelectTextControlCombo__WEBPACK_IMPORTED_MODULE_0__.SelectTextControlCombo, {
        label: "Format",
        value: this.props.format,
        options: format_options,
        onChange: this.props.onChange
      });
    } else {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("p", {
        children: "Loading formats"
      });
    }
  }

  /**
   * Map the format_option to a select list option
   *
   * @param format
   * @returns {{label: *, value: *}}
   */
  formatOption(format) {
    return {
      value: format.value,
      label: format.label
    };
  }
  render() {
    return this.formatsSelect();
  }
}

/***/ },

/***/ "./src/oik-content/numberposts.js"
/*!****************************************!*\
  !*** ./src/oik-content/numberposts.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NumberPosts: () => (/* binding */ NumberPosts)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");

/**
 * Implements the NumberPosts control
 *
 * Usage:
 * <NumberPosts value={ attributes.numberposts } onChange={onChangeNumberPosts} />
 *
 * @copyright (C) Copyright Bobbing Wide 2020
 * @author Herb Miller @bobbingwide
 */
const {
  RangeControl
} = wp.components;
const {
  Component
} = wp.element;
class NumberPosts extends Component {
  constructor() {
    super(...arguments);
    console.log(this);
  }
  render() {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(RangeControl, {
      label: "Number Posts",
      value: this.props.numberposts,
      onChange: this.props.onChange,
      min: 1,
      max: 100,
      allowRest: true
    });
  }
}

/***/ },

/***/ "./src/oik-content/post_type.js"
/*!**************************************!*\
  !*** ./src/oik-content/post_type.js ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PostTypes: () => (/* binding */ PostTypes)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");

/**
 * Implements the PostTypes selection list
 *
 * @copyright (C) Copyright Bobbing Wide 2020
 * @author Herb Miller @bobbingwide
 */
const {
  select,
  subscribe
} = wp.data;
const {
  Component
} = wp.element;
const {
  SelectControl
} = wp.components;
class PostTypes extends Component {
  constructor() {
    super(...arguments);
    this.state = {
      postTypes: []
    };
    //console.log( this.state);
    //console.log( this );
  }
  componentDidMount() {
    const unsubscribe = subscribe(() => {
      const postTypes = select('core').getPostTypes({
        per_page: -1
      });
      //console.group( "PT");
      //console.log( this.state.postTypes);
      //console.log( postTypes );
      //console.groupEnd();
      this.setState({
        postTypes
      });
    });
  }
  postTypeList() {
    var postTypes = this.state.postTypes;
    if (postTypes) {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("ul", {
        children: postTypes.map(postType => this.postTypeMap(postType))
      });
    } else {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
        children: "Post type"
      });
    }
  }
  postTypeListSelect(props) {
    var postTypes = this.state.postTypes;
    if (postTypes) {
      var options = postTypes.map(postType => this.postTypeOption(postType));
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(SelectControl, {
        label: "Post Type",
        value: this.props.postType,
        options: options,
        onChange: this.props.onChange
      });
    } else {
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
        children: "Loading post types"
      });
    }
  }

  /**
   * Map the postTypes to a select list
   * @param postType
   * @returns {*}
   */

  postTypeMap(postType) {
    console.log(postType);
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("li", {
      children: postType.slug
    });
  }

  /**
   * Map the postType to a select list option
   *
   * @param postType
   * @returns {{label: *, value: *}}
   */
  postTypeOption(postType) {
    return {
      value: postType.slug,
      label: postType.name
    };
  }
  render() {
    return this.postTypeListSelect();
  }
}

/***/ },

/***/ "./src/oik-content/editor.scss"
/*!*************************************!*\
  !*** ./src/oik-content/editor.scss ***!
  \*************************************/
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
/************************************************************************/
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
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************************!*\
  !*** ./src/oik-content/index.js ***!
  \**********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _editor_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./editor.scss */ "./src/oik-content/editor.scss");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _edit__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./edit */ "./src/oik-content/edit.js");
/**
 * Implements the oik dynamic content shortcodes block
 *
 * @copyright (C) Copyright Bobbing Wide 2020,2021
 * @author Herb Miller @bobbingwide
 */
//import './style.scss';



/**
 * Register the oik-block/shortcode-block block
 *
 * registerBlockType is a function which takes the name of the block to register
 * and an object that contains the properties of the block.
 * Some of these properties are objects and others are functions
 */
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_1__.registerBlockType)(
// Namespaced, hyphens, lowercase, unique name
'oik/content-block', {
  /**
   * @see ./edit.js
   */
  edit: _edit__WEBPACK_IMPORTED_MODULE_2__["default"],
  save({
    attributes
  }) {
    return null;
  }
}));
})();

/******/ })()
;
//# sourceMappingURL=content-block.js.map