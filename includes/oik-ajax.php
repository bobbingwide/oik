<?php // (C) Copyright Bobbing Wide 2013-2017, 2025, 2026, 2027

/**
 * Ajax shortcode list
 * 
 * List the shortcodes when requested by AJAX.
 * Only do this if the current user is able to edit posts.
 * after we've checked the nonce.
 */
function oik_ajax_list_shortcodes() {
    $result =  check_ajax_referer( 'oik-quicktags', 'nonce' );
    //bw_trace2( $result, "checked_nonce", false);
	if ( current_user_can( 'edit_posts')) {
		do_action( "oik_add_shortcodes" );
		oik_require( 'shortcodes/oik-codes.php' );
		$sc_list=bw_shortcode_list();
		$sc_json=json_encode( $sc_list );
		bw_trace2( $sc_json );
		echo $sc_json;
	}
	die();
}

/**
 * Ajax shortcode syntax
 *
 * Displays the syntax of the requested shortcode to an authenticated user of the editor.
 *
 */
function oik_ajax_load_shortcode_syntax() {
    check_ajax_referer( 'oik-quicktags', 'nonce' );
    if ( !current_user_can( 'edit_posts')) {
        wp_die();
    }
    do_action("oik_add_shortcodes");
    oik_require("includes/oik-sc-help.php");
    $shortcode = bw_array_get($_REQUEST, 'shortcode', 'oik');
    if ( shortcode_exists( $shortcode ) ) {
        $sc_syntax = _bw_lazy_sc_syntax($shortcode);
        $sc_json = json_encode($sc_syntax);
        bw_trace2($sc_json, "sc_json");
        echo $sc_json;
    }
    wp_die();
}

/**
 * Ajax shortcode help information
 *
 * Display additional help information for the shortcode to an authenticated user of the editor.
 * Note: This invokes the `example` function rather than the `help` function.
 */
function oik_ajax_load_shortcode_help() {
    check_ajax_referer( 'oik-quicktags', 'nonce' );
    if ( !current_user_can( 'edit_posts')) {
        wp_die();
    }
    do_action( "oik_add_shortcodes" );
    oik_require( "includes/oik-sc-help.php" );
    $shortcode = bw_array_get( $_REQUEST, 'shortcode', 'oik' );
    //bw_trace2( $shortcode, "shortcode" );
    if ( shortcode_exists( $shortcode ) ) {
      $sc_help = bw_lazy_sc_example($shortcode);
      bw_trace2($sc_help, "sc_help");
      echo $sc_help;
      bw_flush();
    }
    wp_die();
}

/**
 * Implement "shortcode_ui_before_do_shortcode" action for oik-shortcake
 *
 */
function oik_shortcake_shortcode_ui_before_do_shortcode() {
  //oik_require( "includes/oik-sc-help.php" );
	oik_require_lib( "class-dependencies-cache" );
  dependencies_cache::save_scripts();
  echo( "<!-- before shortcode preview -->" );
  
} 


/**
 * Implement "shortcode_ui_after_do_shortcode" action for oik-shortcake
 * 
 */
function oik_shortcake_shortcode_ui_after_do_shortcode() {
	dependencies_cache::query_dependencies_changes();
	dependencies_cache::replay_dependencies();
  //bw_report_scripts();
  //bw_flush();
  wp_print_footer_scripts();
  echo( "<!-- after shortcode preview -->" );
} 

/**
 * AJAX shortcode pre-shortcake's implementation
 *
 * 
 */
function oik_ajax_do_shortcode() {
  do_action( "oik_add_shortcodes" );
  add_action( "shortcode_ui_before_do_shortcode", "oik_shortcake_shortcode_ui_before_do_shortcode" );
  add_action( "shortcode_ui_after_do_shortcode", "oik_shortcake_shortcode_ui_after_do_shortcode" );
} 

 
/**
 * Register AJAX actions.
 */
function oik_ajax_lazy_init() {
  add_action( 'wp_ajax_oik_ajax_list_shortcodes', 'oik_ajax_list_shortcodes' );
  add_action( 'wp_ajax_oik_ajax_load_shortcode_syntax', 'oik_ajax_load_shortcode_syntax' );
  add_action( 'wp_ajax_oik_ajax_load_shortcode_help', 'oik_ajax_load_shortcode_help' );
  add_action( 'wp_ajax_do_shortcode', "oik_ajax_do_shortcode", 9 );
}