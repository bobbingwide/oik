<?php // (C) Copyright Bobbing Wide 2017, 2026

class Tests_issue_63 extends BW_UnitTestCase {



  /**
	 * Tests that our "Howdy %s", replacement logic still works in the latest version of WordPress
	 *
     * Updated for WordPress 7.2, where the Howdy, bit is now on the user-info node rather than my-account.
   *
	 * - We need to get WordPress to create the user-info node
	 * - testing that it contains what we expect
	 * - Note: The UK English version is "Hi, %s" with %s being replaced by a span surrounding the user id
	 * - we then modify it using oik_admin_bar_menu()
	 * - and check it contains our replacement for the Howdy, part... which is Hi, in UK English ( en_GB)
	 *
	 * If the test fails when checking for "Hi," then it could be because the language files do not match the version of WordPress.
	 * This was the case in the qw/wpms environment.
   *
   * The user-info's title contains the user's avatar.
   * In en_GB Howdy translates to Hi.
   * omga stands for 'oh my giddy aunt'
   *  `
   *  [id] => (string) "user-info"
   *  [title] => (string) "<img alt='' src='https://secure.gravatar.com/avatar/78d52384494519a17d6499b775ab63e14b1ad83dff895b8f160b19dc32096ea4?s=64&#038;d=mm&#038;r=g'
   *  srcset='https://secure.gravatar.com/avatar/78d52384494519a17d6499b775ab63e14b1ad83dff895b8f160b19dc32096ea4?s=128&#038;d=mm&#038;r=g 2x'
   *  class='avatar avatar-64 photo' height='64' width='64' loading='lazy' decoding='async'/>
   *  <span class='display-name howdy'>Hi,
   *  <span class='user-display-name'>wp</span>
   *  </span><span class='username' hidden>wp</span>
   *  <span class='display-name edit-profile'>Edit Profile</span>"
   *  [icon] => (boolean)
   *  [parent] => (string) "user-actions"
   *  [href] => (string) "https://s-b.dev/wordpress/wp-admin/profile.php"
   *  [group] => (boolean)
   *  [meta] => Array
	 */
	function tests_oik_admin_bar_menu() {
		require_once( ABSPATH . WPINC . '/class-wp-admin-bar.php' );
		oik_require_lib( "oik_plugins" );
		bw_update_option( "howdy", "omga:" );
		$this->switch_to_locale( 'en_GB' );
		$user = wp_set_current_user( 1 );
		$wp_admin_bar = new WP_admin_bar();
		wp_admin_bar_my_account_menu( $wp_admin_bar );
        bw_trace2( $wp_admin_bar, 'wp_admin_bar', false );
		$node = $wp_admin_bar->get_node( 'user-info' );
        bw_trace2( $node , 'node', false );
		$this->assertEquals( 'user-info', $node->id );
		$this->assertStringContainsString( "Hi, <span class='user-display-name'>", $node->title );
		oik_admin_bar_menu( $wp_admin_bar );
		$node = $wp_admin_bar->get_node( 'user-info' );
		$this->assertStringContainsString( "omga: <span class='user-display-name'>", $node->title );
		
	}																									
	


}
