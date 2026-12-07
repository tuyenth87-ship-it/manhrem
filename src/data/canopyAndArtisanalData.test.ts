import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANNOTATED_PRODUCT_POSTS,
  CANOPY_STANDARD_PRICE,
  DEDUPLICATION_SUMMARY,
  LINKED_AISTUDIO_APP_URL,
  MARKET_PRICE_SUMMARY_TABLE,
  calculateCanopyOrderTotal,
  filterAnnotatedProducts,
  generateFullCatalogFacebookPost,
  getCanopyProductById,
  getDeduplicatedProductPosts,
} from './canopyAndArtisanalData';

test('Màn khung standard price is exactly 1,000,000 VND per 1.8m x 2.0m set', () => {
  assert.equal(CANOPY_STANDARD_PRICE, 1000000);
  const singleSet = calculateCanopyOrderTotal({
    modelCode: 'MK-TH-01',
    setsCount: 1,
  });
  assert.equal(singleSet.canopyUnitPrice, 1000000);
  assert.equal(singleSet.canopySubtotal, 1000000);
  assert.equal(singleSet.discountAmount, 0);
  assert.equal(singleSet.finalTotal, 1000000);
  assert.equal(singleSet.freeInstallation, true);
});

test('Multi-set Màn khung order applies 50,000 VND/set discount and calculates combo items accurately', () => {
  const comboOrder = calculateCanopyOrderTotal({
    modelCode: 'MK-TH-02',
    setsCount: 2,
    includeWindowCurtainMeters: 2.5,
    tuongBottle500mlCount: 2,
    tuongGiftJarCount: 1,
  });
  // 2 sets = 2,000,000; 2.5m curtain * 600,000 = 1,500,000; 2*65,000 + 1*120,000 = 250,000
  // Discount for 2 sets = 100,000 -> Final = 3,650,000
  assert.equal(comboOrder.canopySubtotal, 2000000);
  assert.equal(comboOrder.curtainSubtotal, 1500000);
  assert.equal(comboOrder.tuongSubtotal, 250000);
  assert.equal(comboOrder.discountAmount, 100000);
  assert.equal(comboOrder.finalTotal, 3650000);
});

test('Deduplication removes all duplicate primary and secondary images across all 96 annotated posts', () => {
  const dedupedPosts = getDeduplicatedProductPosts();
  assert.equal(dedupedPosts.length, 96);
  assert.equal(ANNOTATED_PRODUCT_POSTS.length, 96);
  assert.equal(MARKET_PRICE_SUMMARY_TABLE.length, 36);

  // Verify no two posts share the exact same primary imageUrl
  const primaryImages = dedupedPosts.map((p) => p.imageUrl);
  const uniquePrimaryImages = new Set(primaryImages);
  assert.equal(uniquePrimaryImages.size, dedupedPosts.length);

  // Verify no post has duplicate secondaryImages and no secondary image overlaps across posts
  const allSeenImages = new Set<string>(primaryImages);
  for (const post of dedupedPosts) {
    if (post.secondaryImages) {
      const uniqueSecondary = new Set(post.secondaryImages);
      assert.equal(
        uniqueSecondary.size,
        post.secondaryImages.length,
        `Post ${post.code} has duplicate secondaryImages`
      );
      for (const secImg of post.secondaryImages) {
        assert.ok(!allSeenImages.has(secImg), `Duplicate image across posts: ${secImg}`);
        allSeenImages.add(secImg);
      }
      // Verify known byte-for-byte duplicate files are excluded
      assert.ok(
        !post.secondaryImages.includes(
          '/assets/aistudio/Gemini_Generated_Image_v2fukev2fukev2fu__1__6f3f19ae.webp'
        )
      );
      assert.ok(
        !post.secondaryImages.includes(
          '/assets/aistudio/Gemini_Generated_Image_v2fukev2fukev2fu__2__6f3f19ae.webp'
        )
      );
    }
  }

  // Verify deduplication summary accounting
  assert.equal(DEDUPLICATION_SUMMARY.totalUploaded, 583);
  assert.equal(DEDUPLICATION_SUMMARY.totalRemovedDuplicates, 80);
  assert.equal(DEDUPLICATION_SUMMARY.totalUniquePublished, 503);
  assert.equal(DEDUPLICATION_SUMMARY.groups.length, 30);
});

test('All annotated products have market price tiers, visual annotations, specs, and clear Facebook post copy', () => {
  const canopyAndBeddingItems = filterAnnotatedProducts('man-khung-1tr');
  assert.equal(canopyAndBeddingItems.length, 47);

  const ctRem04 = getCanopyProductById('CT-REM-2027-04');
  assert.ok(ctRem04);
  assert.equal(ctRem04?.numericPrice, 420000);
  assert.equal(
    ctRem04?.imageUrl,
    '/assets/aistudio/736981145_2518282531926751_8361434592126995760_n_f0b12d01.webp'
  );
  assert.equal(ctRem04?.secondaryImages?.length, 7);
  assert.equal(Object.keys(ctRem04?.imageCaptions || {}).length, 8);

  const ctRem05 = getCanopyProductById('CT-REM-2027-05');
  assert.ok(ctRem05);
  assert.equal(ctRem05?.numericPrice, 520000);
  assert.equal(
    ctRem05?.imageUrl,
    '/assets/aistudio/558117125_2281220608966279_8097357482068475047_n_ec282331.webp'
  );
  assert.equal(ctRem05?.secondaryImages?.length, 16);
  assert.equal(Object.keys(ctRem05?.imageCaptions || {}).length, 17);

  const ctBat01 = getCanopyProductById('CT-BAT-2027-01');
  assert.ok(ctBat01);
  assert.equal(ctBat01?.numericPrice, 185000);
  assert.equal(
    ctBat01?.imageUrl,
    '/assets/aistudio/481466686_2103065446781797_5244711693742357898_n_beb4ea61.webp'
  );
  assert.equal(ctBat01?.secondaryImages?.length, 7);
  assert.equal(Object.keys(ctBat01?.imageCaptions || {}).length, 8);

  const dgNt02 = getCanopyProductById('DG-NT-2027-02');
  assert.ok(dgNt02);
  assert.equal(dgNt02?.numericPrice, 1950000);
  assert.equal(
    dgNt02?.imageUrl,
    '/assets/aistudio/489951440_2134887456932929_6576684746171621743_n_9e7fef11.webp'
  );
  assert.equal(dgNt02?.secondaryImages?.length, 5);
  assert.equal(Object.keys(dgNt02?.imageCaptions || {}).length, 6);

  const ctRem01 = getCanopyProductById('CT-REM-2027-01');
  assert.ok(ctRem01);
  assert.equal(ctRem01?.numericPrice, 850000);
  assert.equal(
    ctRem01?.imageUrl,
    '/assets/aistudio/936734911_2670401270048209_4812994824941129673_n_806d8567.webp'
  );
  assert.equal(ctRem01?.secondaryImages?.length, 13);
  assert.equal(Object.keys(ctRem01?.imageCaptions || {}).length, 14);

  const ctRem02 = getCanopyProductById('CT-REM-2027-02');
  assert.ok(ctRem02);
  assert.equal(ctRem02?.numericPrice, 600000);
  assert.equal(
    ctRem02?.imageUrl,
    '/assets/aistudio/832913661_2602457276842609_7727801877299632772_n_dba68766.webp'
  );
  assert.equal(ctRem02?.secondaryImages?.length, 10);
  assert.equal(Object.keys(ctRem02?.imageCaptions || {}).length, 11);

  const ctRem03 = getCanopyProductById('CT-REM-2027-03');
  assert.ok(ctRem03);
  assert.equal(ctRem03?.numericPrice, 550000);
  assert.equal(
    ctRem03?.imageUrl,
    '/assets/aistudio/935144996_2667010997053903_8455788800232964574_n_73ee3b16.webp'
  );
  assert.equal(ctRem03?.secondaryImages?.length, 8);
  assert.equal(Object.keys(ctRem03?.imageCaptions || {}).length, 9);

  const dgNt01 = getCanopyProductById('DG-NT-2027-01');
  assert.ok(dgNt01);
  assert.equal(dgNt01?.numericPrice, 1850000);
  assert.equal(
    dgNt01?.imageUrl,
    '/assets/aistudio/916149584_2655933174828352_1494451808136905988_n_863cc740.webp'
  );
  assert.equal(dgNt01?.secondaryImages?.length, 3);
  assert.equal(Object.keys(dgNt01?.imageCaptions || {}).length, 4);

  const dkdNt01 = getCanopyProductById('DKD-NT-01');
  assert.ok(dkdNt01);
  assert.equal(dkdNt01?.numericPrice, 11260000);
  assert.equal(
    dkdNt01?.imageUrl,
    '/assets/aistudio/DKD_NT_2027_01_bang_gia_nem_cao_su_kymdan_deluxe_hd.webp'
  );
  assert.equal(dkdNt01?.secondaryImages?.length, 1);

  const dshNt01 = getCanopyProductById('DSH-NT-01');
  assert.ok(dshNt01);
  assert.equal(dshNt01?.numericPrice, 2380000);
  assert.equal(
    dshNt01?.imageUrl,
    '/assets/aistudio/DSH_NT_2027_01_bang_gia_dem_song_hong_back_essential_sieu_nay_hd.webp'
  );

  const devNt01 = getCanopyProductById('DEV-NT-01');
  assert.ok(devNt01);
  assert.equal(devNt01?.numericPrice, 2890000);
  assert.equal(
    devNt01?.imageUrl,
    '/assets/aistudio/DEV_NT_2027_01_bang_gia_dem_everon_artemis_ceramic_hd.webp'
  );

  const dvkNt01 = getCanopyProductById('DVK-NT-01');
  assert.ok(dvkNt01);
  assert.equal(dvkNt01?.numericPrice, 1650000);
  assert.equal(
    dvkNt01?.imageUrl,
    '/assets/aistudio/DVK_NT_2027_01_bang_gia_dem_vikosan_bong_ep_nano_lo_xo_hd.webp'
  );

  const remNt01 = getCanopyProductById('REM-NT-01');
  assert.ok(remNt01);
  assert.equal(
    remNt01?.imageUrl,
    '/assets/aistudio/REM_NT_2027_01_rem_vai_2_lop_am_tran_biet_thu.webp'
  );
  assert.equal(remNt01?.secondaryImages?.length, 3);
  assert.equal(Object.keys(remNt01?.imageCaptions || {}).length, 4);

  const remNt02 = getCanopyProductById('REM-NT-02');
  assert.ok(remNt02);
  assert.equal(
    remNt02?.imageUrl,
    '/assets/aistudio/REM_NT_2027_03_rem_cau_vong_han_quoc_modero.webp'
  );
  assert.equal(remNt02?.secondaryImages?.length, 2);
  assert.equal(Object.keys(remNt02?.imageCaptions || {}).length, 3);

  const tet01 = getCanopyProductById('TET-2027-01');
  assert.ok(tet01);
  assert.equal(
    tet01?.imageUrl,
    '/assets/aistudio/L_ch_T_t_2027_Tuy_n_Hoa_R_c_R__bac55063.webp'
  );
  assert.equal(tet01?.secondaryImages?.length, 1);
  assert.equal(Object.keys(tet01?.imageCaptions || {}).length, 2);
  assert.ok(tet01?.facebookPostCopy.includes('Xuân sang én liệng lưng trời'));

  const tet02 = getCanopyProductById('TET-2027-02');
  assert.ok(tet02);
  assert.equal(
    tet02?.imageUrl,
    '/assets/aistudio/Gemini_Generated_Image_q0bdc6q0bdc6q0bd_65f67820.webp'
  );
  assert.equal(tet02?.secondaryImages?.length, 1);
  assert.equal(Object.keys(tet02?.imageCaptions || {}).length, 2);
  assert.ok(tet02?.facebookPostCopy.includes('Bốn mùa bánh lăn dặm trường'));

  // Verify the 2 newest Factory-Showroom (NM-NT-01) & Traditional Soy Sauce Workshop (TNT-XUONG-01) posts
  const nmNt01 = getCanopyProductById('NM-NT-01');
  assert.ok(nmNt01);
  assert.equal(nmNt01?.numericPrice, 600000);
  assert.equal(
    nmNt01?.imageUrl,
    '/assets/aistudio/Nh__m_y_Ng_c_Tuy_n_gi_a___ng_xanh_458fd435.webp'
  );
  assert.equal(Object.keys(nmNt01?.imageCaptions || {}).length, 1);

  const tntXuong01 = getCanopyProductById('TNT-XUONG-01');
  assert.ok(tntXuong01);
  assert.equal(tntXuong01?.numericPrice, 65000);
  assert.equal(
    tntXuong01?.imageUrl,
    '/assets/aistudio/X__ng_t__ng_Ng_c_Tuy_n_truy_n_th_ng_196aaa5d.webp'
  );
  assert.equal(Object.keys(tntXuong01?.imageCaptions || {}).length, 1);

  // Verify the 2 Wedding Hall Drapery (SK-NT-01) & Flagship 3-Story Showroom (SR-NT-03) posts covering all 4 uploaded images
  const skNt01 = getCanopyProductById('SK-NT-01');
  assert.ok(skNt01);
  assert.equal(skNt01?.numericPrice, 380000);
  assert.equal(
    skNt01?.imageUrl,
    '/assets/aistudio/S_nh_c__i_h_ng_v_ng_Ng_c_Tuy_n_L__Hoa_a2276db1.webp'
  );
  assert.equal(Object.keys(skNt01?.imageCaptions || {}).length, 1);

  const srNt03 = getCanopyProductById('SR-NT-03');
  assert.ok(srNt03);
  assert.equal(srNt03?.numericPrice, 1000000);
  assert.equal(
    srNt03?.imageUrl,
    '/assets/aistudio/Gemini_Generated_Image_pmcpzzpmcpzzpmcp_6d5cc9a9.webp'
  );
  assert.equal(srNt03?.secondaryImages?.length, 2);
  assert.equal(Object.keys(srNt03?.imageCaptions || {}).length, 3);

  // Verify the 2 newest Luxury Jacquard Tencel 5-Piece Quilted Bedding Set posts (CGL-JC-01 & CGL-JC-02) covering all 22 uploaded images
  const cglJc01 = getCanopyProductById('CGL-JC-01');
  assert.ok(cglJc01);
  assert.equal(cglJc01?.numericPrice, 1250000);
  assert.equal(cglJc01?.imageUrl, '/assets/aistudio/IMG_9507_1503f7a8.webp');
  assert.equal(cglJc01?.secondaryImages?.length, 11);
  assert.equal(Object.keys(cglJc01?.imageCaptions || {}).length, 12);

  const cglJc02 = getCanopyProductById('CGL-JC-02');
  assert.ok(cglJc02);
  assert.equal(cglJc02?.numericPrice, 1250000);
  assert.equal(cglJc02?.imageUrl, '/assets/aistudio/IMG_9519_10ba7414.webp');
  assert.equal(cglJc02?.secondaryImages?.length, 9);
  assert.equal(Object.keys(cglJc02?.imageCaptions || {}).length, 10);

  // Verify the 2 ELAN Mattress posts (DEL-NT-01 & DEL-NT-02) and Wallpaper & 3D Silk Mural post (GDT-NT-01)
  const delNt01 = getCanopyProductById('DEL-NT-01');
  assert.ok(delNt01);
  assert.equal(delNt01?.numericPrice, 3350000);
  assert.equal(delNt01?.imageUrl, '/assets/aistudio/DEL_NT_01_dem_lo_xo_elan_vip_elannova_vimatt_hd.webp');
  assert.equal(delNt01?.secondaryImages?.length, 12);
  assert.ok(delNt01?.secondaryImages?.includes('/assets/aistudio/IMG_9328_elan_vip_iii_phong_ngu_hd.webp'));
  assert.ok(delNt01?.secondaryImages?.includes('/assets/aistudio/IMG_9330_elannova_lien_ket_phong_ngu_hd.webp'));
  assert.ok(!delNt01?.secondaryImages?.includes('/assets/aistudio/IMG_9341_94ed9ffe.webp'));
  assert.equal(Object.keys(delNt01?.imageCaptions || {}).length, 13);

  const delNt02 = getCanopyProductById('DEL-NT-02');
  assert.ok(delNt02);
  assert.equal(delNt02?.numericPrice, 1950000);
  assert.equal(delNt02?.imageUrl, '/assets/aistudio/DEL_NT_02_dem_nano_foam_bong_ep_see_elan_hd.webp');
  assert.equal(delNt02?.secondaryImages?.length, 7);
  assert.equal(Object.keys(delNt02?.imageCaptions || {}).length, 8);

  const gdtNt01 = getCanopyProductById('GDT-NT-01');
  assert.ok(gdtNt01);
  assert.equal(gdtNt01?.numericPrice, 65000);
  assert.equal(gdtNt01?.imageUrl, '/assets/aistudio/GDT_NT_01_giay_dan_tuong_ngoc_tuyen_bang_gia_hd.webp');
  assert.equal(gdtNt01?.secondaryImages?.length, 5);
  assert.equal(Object.keys(gdtNt01?.imageCaptions || {}).length, 6);

  // Verify the 2 newest bamboo roll-up blind posts (MT-TC-05 & MT-TC-06) covering all 12 uploaded photos
  const mtTc05 = getCanopyProductById('MT-TC-05');
  assert.ok(mtTc05);
  assert.equal(mtTc05?.numericPrice, 300000);
  assert.equal(mtTc05?.imageUrl, '/assets/aistudio/MT_TC_05_tam_lien_khung_trien_long_chim_hd.webp');
  assert.equal(mtTc05?.secondaryImages?.length, 6);
  assert.equal(Object.keys(mtTc05?.imageCaptions || {}).length, 7);

  const mtTc06 = getCanopyProductById('MT-TC-06');
  assert.ok(mtTc06);
  assert.equal(mtTc06?.numericPrice, 260000);
  assert.equal(mtTc06?.imageUrl, '/assets/aistudio/MT_TC_06_lien_hoa_ngu_ngu_son_thuy_truc_hd.webp');
  assert.equal(mtTc06?.secondaryImages?.length, 6);
  assert.equal(Object.keys(mtTc06?.imageCaptions || {}).length, 7);

  // Verify the 6 posts from the 18 uploaded Alyda Royal Embroidery & Korean Princess Lavender bedding photos
  const alydaPeony = getCanopyProductById('CGL-AL-01');
  assert.ok(alydaPeony);
  assert.equal(alydaPeony?.numericPrice, 2150000);
  assert.equal(alydaPeony?.secondaryImages?.length, 2);

  const alydaVersailles = getCanopyProductById('CGL-AL-02');
  assert.ok(alydaVersailles);
  assert.equal(alydaVersailles?.numericPrice, 2150000);
  assert.equal(alydaVersailles?.secondaryImages?.length, 2);
  assert.equal(Object.keys(alydaVersailles?.imageCaptions || {}).length, 3);

  const alydaCrown = getCanopyProductById('CGL-AL-03');
  assert.ok(alydaCrown);
  assert.equal(alydaCrown?.numericPrice, 2150000);
  assert.equal(alydaCrown?.secondaryImages?.length, 2);

  const alydaLeopard = getCanopyProductById('CGL-AL-04');
  assert.ok(alydaLeopard);
  assert.equal(alydaLeopard?.numericPrice, 2150000);
  assert.equal(alydaLeopard?.secondaryImages?.length, 1);

  const alydaGarden = getCanopyProductById('CGL-AL-05');
  assert.ok(alydaGarden);
  assert.equal(alydaGarden?.numericPrice, 2150000);
  assert.equal(alydaGarden?.secondaryImages?.length, 4);
  assert.equal(Object.keys(alydaGarden?.imageCaptions || {}).length, 5);

  const princessLavender = getCanopyProductById('CGL-CC-01');
  assert.ok(princessLavender);
  assert.equal(princessLavender?.numericPrice, 1350000);
  assert.equal(princessLavender?.secondaryImages?.length, 8);
  assert.equal(Object.keys(princessLavender?.imageCaptions || {}).length, 9);
  assert.equal(
    princessLavender?.imageUrl,
    '/assets/aistudio/CGL_CC_01_ren_cong_chua_bang_gia_hd.webp'
  );

  const drorTencel = getCanopyProductById('CGL-DR-01');
  assert.ok(drorTencel);
  assert.equal(drorTencel?.numericPrice, 1450000);
  assert.equal(Object.keys(drorTencel?.imageCaptions || {}).length, 5);

  // Verify the 6 previous posts from the 18 uploaded Alyda LT 28 & Sky Silk Tencel bedding photos
  const alydaLt28 = getCanopyProductById('CGL-LT-28');
  assert.ok(alydaLt28);
  assert.equal(alydaLt28?.numericPrice, 2150000);
  assert.equal(alydaLt28?.secondaryImages?.length, 2);
  assert.equal(
    alydaLt28?.imageUrl,
    '/assets/aistudio/CGL_LT_28_alyda_7_mon_bang_gia_hd.webp'
  );

  const skySilkRedPink = getCanopyProductById('CGL-SK-01');
  assert.ok(skySilkRedPink);
  assert.equal(skySilkRedPink?.numericPrice, 1150000);
  assert.equal(skySilkRedPink?.secondaryImages?.length, 3);

  const skySilkGoldWhite = getCanopyProductById('CGL-SK-02');
  assert.ok(skySilkGoldWhite);
  assert.equal(skySilkGoldWhite?.numericPrice, 1150000);
  assert.equal(skySilkGoldWhite?.secondaryImages?.length, 2);

  const skySilkGreenTeal = getCanopyProductById('CGL-SK-03');
  assert.ok(skySilkGreenTeal);
  assert.equal(skySilkGreenTeal?.numericPrice, 1150000);
  assert.equal(skySilkGreenTeal?.secondaryImages?.length, 3);

  const skySilkBlueIce = getCanopyProductById('CGL-SK-04');
  assert.ok(skySilkBlueIce);
  assert.equal(skySilkBlueIce?.numericPrice, 1150000);
  assert.equal(skySilkBlueIce?.secondaryImages?.length, 3);

  const skySilkGreySlate = getCanopyProductById('CGL-SK-05');
  assert.ok(skySilkGreySlate);
  assert.equal(skySilkGreySlate?.numericPrice, 1150000);
  assert.equal(skySilkGreySlate?.secondaryImages?.length, 2);

  // Verify the 5 internet-researched & downloaded mattress posts
  const demSongHongBackEssential = getCanopyProductById('DSH-BE-01');
  assert.ok(demSongHongBackEssential);
  assert.equal(demSongHongBackEssential?.numericPrice, 6750000);
  assert.equal(demSongHongBackEssential?.imageUrl, '/assets/aistudio/dem_song_hong_back_essential_1.webp');
  assert.equal(demSongHongBackEssential?.secondaryImages?.length, 1);

  const nemCaoSuKimCuong = getCanopyProductById('DKC-HG-01');
  assert.ok(nemCaoSuKimCuong);
  assert.equal(nemCaoSuKimCuong?.numericPrice, 4950000);
  assert.equal(nemCaoSuKimCuong?.imageUrl, '/assets/aistudio/nem_cao_su_kim_cuong_happy_gold_1.webp');

  const demEveronArtemis = getCanopyProductById('DEV-AT-01');
  assert.ok(demEveronArtemis);
  assert.equal(demEveronArtemis?.numericPrice, 3850000);
  assert.equal(demEveronArtemis?.imageUrl, '/assets/aistudio/dem_everon_artemis_1.webp');
  assert.equal(demEveronArtemis?.secondaryImages?.length, 1);

  const nemCaoSuLienALaDome = getCanopyProductById('DLA-LD-01');
  assert.ok(nemCaoSuLienALaDome);
  assert.equal(nemCaoSuLienALaDome?.numericPrice, 8950000);
  assert.equal(nemCaoSuLienALaDome?.imageUrl, '/assets/aistudio/nem_cao_su_lien_a_ladome_1.webp');
  assert.equal(nemCaoSuLienALaDome?.secondaryImages?.length, 1);

  const demHanvicoNano = getCanopyProductById('DHV-NN-01');
  assert.ok(demHanvicoNano);
  assert.equal(demHanvicoNano?.numericPrice, 2850000);
  assert.equal(demHanvicoNano?.imageUrl, '/assets/aistudio/dem_hanvico_nano_khang_khuan_1.webp');
  assert.equal(demHanvicoNano?.secondaryImages?.length, 1);

  // Verify the upgraded MT-TH-01 post with 21 bamboo blind designs & 8 HD images (IMG_9290 & IMG_9291 moved to VID-BT-01)
  const manhTrucBietThu = getCanopyProductById('MT-TH-01');
  assert.ok(manhTrucBietThu);
  assert.equal(manhTrucBietThu?.numericPrice, 260000);
  assert.equal(manhTrucBietThu?.imageUrl, '/assets/aistudio/MT_PT_01_manh_truc_phong_tho_hd.webp');
  assert.equal(manhTrucBietThu?.secondaryImages?.length, 7);
  assert.equal(Object.keys(manhTrucBietThu?.imageCaptions || {}).length, 8);

  const videoBietThu = getCanopyProductById('VID-BT-01');
  assert.ok(videoBietThu);
  assert.equal(videoBietThu?.mediaType, 'video');
  assert.equal(videoBietThu?.videoUrl, '/assets/aistudio/2026-10-27-120102922_bd1f1539.mp4');
  assert.equal(videoBietThu?.secondaryImages?.length, 2);
  assert.equal(Object.keys(videoBietThu?.imageCaptions || {}).length, 3);
  assert.ok(videoBietThu?.facebookPostCopy.includes(LINKED_AISTUDIO_APP_URL));

  const manHopVanGo = getCanopyProductById('MH-TH-01');
  assert.ok(manHopVanGo);
  assert.equal(manHopVanGo?.numericPrice, 1350000);
  assert.equal(manHopVanGo?.imageUrl, '/assets/aistudio/IMG_9295_0a9c81ad.webp');
  assert.equal(manHopVanGo?.secondaryImages?.length, 1);
  assert.equal(Object.keys(manHopVanGo?.imageCaptions || {}).length, 2);
  assert.ok(manHopVanGo?.facebookPostCopy.includes(LINKED_AISTUDIO_APP_URL));

  const videoXuongManHop = getCanopyProductById('XMH-TH-01');
  assert.ok(videoXuongManHop);
  assert.equal(videoXuongManHop?.mediaType, 'video');
  assert.equal(videoXuongManHop?.videoUrl, '/assets/aistudio/efac290438e544afea301caf4816b714_2cb14457.mp4');
  assert.equal(videoXuongManHop?.secondaryImages?.length, 1);
  assert.equal(Object.keys(videoXuongManHop?.imageCaptions || {}).length, 2);
  assert.ok(videoXuongManHop?.facebookPostCopy.includes(LINKED_AISTUDIO_APP_URL));

  // Verify the 4 posts from the 24 uploaded photos (deduplicated)
  const remCauVongNgocTuyen = getCanopyProductById('RCV-NT-01');
  assert.ok(remCauVongNgocTuyen);
  assert.equal(remCauVongNgocTuyen?.numericPrice, 520000);
  assert.equal(
    remCauVongNgocTuyen?.imageUrl,
    '/assets/aistudio/1792619301615_1293093313519991016_1293093313519991016_001b83f41e2f124f06dffb5c9042fba8_3768728a.webp'
  );

  const remCauVongThongTang = getCanopyProductById('RCV-TH-02');
  assert.ok(remCauVongThongTang);
  assert.equal(remCauVongThongTang?.numericPrice, 520000);
  assert.equal(remCauVongThongTang?.imageUrl, '/assets/aistudio/20261017_162136_c08f9065.webp');

  const remVaiPhongKhach = getCanopyProductById('RV-TH-03');
  assert.ok(remVaiPhongKhach);
  assert.equal(remVaiPhongKhach?.numericPrice, 600000);

  const khaoSatViewHo = getCanopyProductById('KS-VH-01');
  assert.ok(khaoSatViewHo);
  assert.equal(khaoSatViewHo?.numericPrice, 550000);
  assert.equal(khaoSatViewHo?.secondaryImages?.length, 2);

  // Verify the 4 video & showroom posts (with duplicates & CapCut screen removed)
  const remTuDong = getCanopyProductById('RTD-TH-01');
  assert.ok(remTuDong);
  assert.equal(remTuDong?.mediaType, 'video');
  assert.equal(remTuDong?.imageUrl, '/assets/aistudio/IMG_5314_ae0205c4.webp');

  const videoToHop3Tang = getCanopyProductById('VID-TH-01');
  assert.ok(videoToHop3Tang);
  assert.equal(videoToHop3Tang?.mediaType, 'video');
  assert.equal(videoToHop3Tang?.videoUrl, '/assets/aistudio/lv_0_20260706112032_1ddbd08c.mp4');

  const videoRemXanhCoVit = getCanopyProductById('VID-TH-02');
  assert.ok(videoRemXanhCoVit);
  assert.equal(videoRemXanhCoVit?.mediaType, 'video');
  assert.equal(videoRemXanhCoVit?.videoUrl, '/assets/aistudio/2026-07-05-161259219_b4419ba0.mp4');

  const videoVongXep = getCanopyProductById('VX-NT-01');
  assert.ok(videoVongXep);
  assert.equal(videoVongXep?.mediaType, 'video');
  assert.equal(videoVongXep?.numericPrice, 550000);

  // Verify the 4 newest real project posts (CT-REM-2027-01, CT-REM-2027-02, CT-REM-2027-03, DG-NT-2027-01) + 4 Mattress Brand posts + 2 Rèm Ngọc Tuyến posts are at the very top
  assert.deepEqual(
    ANNOTATED_PRODUCT_POSTS.slice(0, 36).map((p) => p.code),
    [
      'CT-REM-2027-04',
      'CT-REM-2027-05',
      'CT-BAT-2027-01',
      'DG-NT-2027-02',
      'CT-REM-2027-01',
      'CT-REM-2027-02',
      'CT-REM-2027-03',
      'DG-NT-2027-01',
      'DKD-NT-01',
      'DSH-NT-01',
      'DEV-NT-01',
      'DVK-NT-01',
      'REM-NT-01',
      'REM-NT-02',
      'TET-2027-01',
      'TET-2027-02',
      'MH-TH-01',
      'XMH-TH-01',
      'VID-BT-01',
      'NM-NT-01',
      'TNT-XUONG-01',
      'SK-NT-01',
      'SR-NT-03',
      'CGL-JC-01',
      'CGL-JC-02',
      'DEL-NT-01',
      'DEL-NT-02',
      'GDT-NT-01',
      'MT-TC-05',
      'MT-TC-06',
      'MT-TC-01',
      'MT-TC-02',
      'MT-TC-03',
      'MT-TC-04',
      'MT-NT-01',
      'MT-NT-02',
    ]
  );

  const demLongVu = getCanopyProductById('DLV-TH-01');
  assert.ok(demLongVu);
  assert.equal(demLongVu?.numericPrice, 1850000);
  assert.equal(demLongVu?.imageUrl, '/assets/aistudio/DLV_TH_01_dem_long_vu_mat_tran_hd.webp');
  assert.equal(demLongVu?.secondaryImages?.length, 4);
  assert.equal(Object.keys(demLongVu?.imageCaptions || {}).length, 5);

  const demKimCuong = getCanopyProductById('DKC-TH-01');
  assert.ok(demKimCuong);
  assert.equal(demKimCuong?.numericPrice, 1850000);
  assert.equal(demKimCuong?.imageUrl, '/assets/aistudio/DKC_TH_01_kim_cuong_mat_tran_hd.webp');
  assert.equal(demKimCuong?.secondaryImages?.length, 3);
  assert.equal(Object.keys(demKimCuong?.imageCaptions || {}).length, 4);

  const demVicuna = getCanopyProductById('DVC-TH-01');
  assert.ok(demVicuna);
  assert.equal(demVicuna?.numericPrice, 2150000);
  assert.equal(demVicuna?.secondaryImages?.length, 3);
  assert.equal(Object.keys(demVicuna?.imageCaptions || {}).length, 4);

  const demCaro = getCanopyProductById('DCR-TH-01');
  assert.ok(demCaro);
  assert.equal(demCaro?.numericPrice, 1750000);
  assert.equal(demCaro?.secondaryImages?.length, 2);
  assert.equal(Object.keys(demCaro?.imageCaptions || {}).length, 3);

  const demGamDo = getCanopyProductById('DGD-TH-01');
  assert.ok(demGamDo);
  assert.equal(demGamDo?.numericPrice, 1450000);
  assert.equal(demGamDo?.imageUrl, '/assets/aistudio/DGD_TH_01_dem_gam_do_la_phong_hd.webp');
  assert.equal(demGamDo?.secondaryImages?.length, 2);
  assert.equal(Object.keys(demGamDo?.imageCaptions || {}).length, 3);

  const khoPhoiDem = getCanopyProductById('KXD-TH-01');
  assert.ok(khoPhoiDem);
  assert.equal(khoPhoiDem?.numericPrice, 1350000);
  assert.equal(khoPhoiDem?.imageUrl, '/assets/aistudio/KXD_AM_01_cao_su_non_american_hd.webp');
  assert.equal(khoPhoiDem?.secondaryImages?.length, 2);
  assert.equal(Object.keys(khoPhoiDem?.imageCaptions || {}).length, 3);

  const chieuMay = getCanopyProductById('CM-TH-01');
  assert.ok(chieuMay);
  assert.equal(chieuMay?.numericPrice, 450000);
  assert.equal(chieuMay?.imageUrl, '/assets/aistudio/chieu_may_dieu_hoa_tuyen_hoa.webp');
  assert.equal(chieuMay?.secondaryImages?.length, 3);
  assert.equal(Object.keys(chieuMay?.imageCaptions || {}).length, 4);

  const batCuonLuoi = getCanopyProductById('BC-TH-01');
  assert.ok(batCuonLuoi);
  assert.equal(batCuonLuoi?.numericPrice, 220000);
  assert.equal(batCuonLuoi?.imageUrl, '/assets/aistudio/BC_TH_01_bat_tu_cuon_hien_nha_typography_hd.webp');
  assert.equal(batCuonLuoi?.secondaryImages?.length, 4);
  assert.equal(Object.keys(batCuonLuoi?.imageCaptions || {}).length, 5);

  const showroomMatTien = getCanopyProductById('SR-TH-01');
  assert.ok(showroomMatTien);
  assert.equal(showroomMatTien?.imageUrl, '/assets/aistudio/Showroom_Ch_n_Ga_G_i___m_Tuy_n_Hoa_0311597c.webp');
  assert.equal(showroomMatTien?.secondaryImages?.length, 3);
  assert.equal(Object.keys(showroomMatTien?.imageCaptions || {}).length, 4);

  const demLoXo = getCanopyProductById('DLX-EH-01');
  assert.ok(demLoXo);
  assert.equal(demLoXo?.numericPrice, 2850000);
  assert.equal(demLoXo?.imageUrl, '/assets/aistudio/DLX_EH_01_dem_lo_xo_everhome_typography_hd.webp');
  assert.equal(demLoXo?.secondaryImages?.length, 7);
  assert.equal(Object.keys(demLoXo?.imageCaptions || {}).length, 8);

  const demCaoSu = getCanopyProductById('DCS-EH-01');
  assert.ok(demCaoSu);
  assert.equal(demCaoSu?.numericPrice, 4850000);
  assert.equal(demCaoSu?.imageUrl, '/assets/aistudio/DCS_EH_01_nem_cao_su_everhome_typography_hd.webp');
  assert.equal(demCaoSu?.secondaryImages?.length, 4);
  assert.equal(Object.keys(demCaoSu?.imageCaptions || {}).length, 5);

  const showroom2Tang = getCanopyProductById('SR-TH-02');
  assert.ok(showroom2Tang);
  assert.equal(
    showroom2Tang?.imageUrl,
    '/assets/aistudio/SR_NT_01_cua_hang_ngoc_tuyen_typography_hd.webp'
  );
  assert.equal(showroom2Tang?.secondaryImages?.length, 4);
  assert.equal(Object.keys(showroom2Tang?.imageCaptions || {}).length, 5);

  const canopyItems = canopyAndBeddingItems.filter((item) => item.code.startsWith('MK-'));
  assert.equal(canopyItems.length, 4);
  for (const item of canopyItems) {
    assert.equal(item.numericPrice, 1000000);
    assert.ok(item.standardDimensions.includes('1,8m'));
    assert.ok(item.standardDimensions.includes('2,0m'));
    assert.ok(item.visualAnnotations.length >= 3);
    assert.ok(item.marketPriceRange.length > 5);
    assert.ok(item.marketPriceTiers.length >= 3);
  }

  const tuongItems = filterAnnotatedProducts('tuong-ngoc-tuyen');
  assert.equal(tuongItems.length, 5);
  for (const item of tuongItems) {
    assert.ok(item.marketPriceTiers.length >= 3);
  }

  const projectItems = filterAnnotatedProducts('cong-trinh-video');
  assert.equal(projectItems.length, 44);
  for (const item of projectItems) {
    assert.ok(item.marketPriceTiers.length >= 3);
  }

  const remToOngVom = getCanopyProductById('RTO-TH-01');
  assert.ok(remToOngVom);
  assert.equal(remToOngVom?.imageUrl, '/assets/aistudio/RTO_TH_01_vach_to_ong_cua_vom_typography_hd.webp');
  assert.equal(remToOngVom?.secondaryImages?.length, 2);
  assert.equal(Object.keys(remToOngVom?.imageCaptions || {}).length, 3);

  const remCuonVP = getCanopyProductById('RC-TH-01');
  assert.ok(remCuonVP);
  assert.equal(remCuonVP?.imageUrl, '/assets/aistudio/RC_TH_01_rem_cuon_van_phong_typography_hd.webp');
  assert.equal(remCuonVP?.secondaryImages?.length, 4);
  assert.equal(Object.keys(remCuonVP?.imageCaptions || {}).length, 5);

  const quyTrinh7Buoc = getCanopyProductById('QT-NT-01');
  assert.ok(quyTrinh7Buoc);
  assert.equal(quyTrinh7Buoc?.imageUrl, '/assets/aistudio/quy_trinh_7_buoc_ngoc_tuyen.webp');
});

test('generateFullCatalogFacebookPost produces comprehensive market-priced post copy', () => {
  const fullPost = generateFullCatalogFacebookPost('all');
  assert.ok(fullPost.includes('1.000.000đ / 1 bộ'));
  assert.ok(fullPost.includes('450.000đ/bộ'));
  assert.ok(fullPost.includes('220.000đ / 1 m²'));
  assert.ok(fullPost.includes('550.000đ / 1 m²'));
  assert.ok(fullPost.includes('600.000đ / mét ngang'));
  assert.ok(fullPost.includes('65.000đ / chai'));
  assert.ok(fullPost.includes('0344.727.528'));
});
