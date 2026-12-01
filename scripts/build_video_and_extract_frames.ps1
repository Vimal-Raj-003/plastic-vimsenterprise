Add-Type -ReferencedAssemblies System.Drawing, System.IO.Compression, System.IO.Compression.FileSystem -TypeDefinition @"
using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;

public class VimsNaturalPhotographicSynthesizer {

    private static double Clamp01(double v) {
        return v < 0.0 ? 0.0 : (v > 1.0 ? 1.0 : v);
    }

    private static double SmoothStep(double e0, double e1, double x) {
        double t = Clamp01((x - e0) / (e1 - e0));
        return t * t * (3.0 - 2.0 * t);
    }

    private static double Lerp(double a, double b, double t) {
        return a + (b - a) * t;
    }

    // Create an "Empty Machined Steel Cavity" version of Scene E by neutralizing the blue polymer pixels
    // inside the runner and circular gear cavity region so we can animate progressive cavity filling.
    private static Bitmap CreateEmptyMoldCavityPlate(Bitmap filledMold) {
        int W = filledMold.Width;
        int H = filledMold.Height;
        Bitmap emptyMold = new Bitmap(W, H, PixelFormat.Format24bppRgb);

        for (int y = 0; y < H; y++) {
            double ny = (double)y / H;
            for (int x = 0; x < W; x++) {
                double nx = (double)x / W;
                Color c = filledMold.GetPixel(x, y);

                bool inCavityRegion = (nx >= 0.22 && nx <= 0.74 && ny >= 0.20 && ny <= 0.79);
                if (inCavityRegion && c.B > c.R + 28 && c.B > c.G + 12) {
                    int lum = (int)(c.R * 0.25 + c.G * 0.45 + c.B * 0.30);
                    int steelR = Math.Min(255, Math.Max(18, (int)(lum * 0.78 + 24)));
                    int steelG = Math.Min(255, Math.Max(22, (int)(lum * 0.82 + 28)));
                    int steelB = Math.Min(255, Math.Max(28, (int)(lum * 0.88 + 34)));
                    emptyMold.SetPixel(x, y, Color.FromArgb(steelR, steelG, steelB));
                } else {
                    emptyMold.SetPixel(x, y, c);
                }
            }
        }
        return emptyMold;
    }

    // Build a clean front-glass specular & rim overlay (1280x720 ARGB) from scene_a_glass_empty.png
    // shifted identically (+54 X, +0 Y) so app.js can composite glass reflections & rim OVER live pellets.
    private static void SaveFrontGlassOverlay(Bitmap bGlassEmpty, string outPath, int W, int H) {
        Bitmap front = new Bitmap(W, H, PixelFormat.Format32bppArgb);
        for (int y = 0; y < H; y++) {
            double vFade = y >= 470 ? 0.0 : (1.0 - SmoothStep(400.0, 470.0, (double)y));
            for (int x = 0; x < W; x++) {
                int srcX = x - 54;
                if (vFade <= 0.001 || srcX < 0 || srcX >= W || x < 810) {
                    front.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    continue;
                }
                Color c = bGlassEmpty.GetPixel(srcX, y);
                double dr = Math.Max(0, c.R - 5);
                double dg = Math.Max(0, c.G - 11);
                double db = Math.Max(0, c.B - 22);
                double lum = 0.25 * dr + 0.45 * dg + 0.30 * db;

                if (lum <= 8.0) {
                    front.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    continue;
                }

                double alpha = Clamp01((lum - 8.0) / 145.0) * 0.82;
                if (lum > 110.0) {
                    alpha = Lerp(alpha, 0.95, SmoothStep(110.0, 210.0, lum));
                }
                alpha *= vFade;

                int r = Math.Min(255, (int)(c.R * 1.05 + 16));
                int g = Math.Min(255, (int)(c.G * 1.05 + 16));
                int b = Math.Min(255, (int)(c.B * 1.05 + 18));
                int a = Math.Min(255, Math.Max(0, (int)(alpha * 255.0)));
                front.SetPixel(x, y, Color.FromArgb(a, r, g, b));
            }
        }
        front.Save(outPath, ImageFormat.Png);
        front.Dispose();
    }

    // Build a unified tall vertical canvas (1280 x 1360) where:
    // - At y = 0..720 (Scene A): The empty borosilicate glass beaker (shifted +54 X, +0 Y so top rim sits flush)
    //   sits directly above the stainless-steel receiving hopper at y = 640..1360.
    private static Bitmap CreateUnifiedGlassToHopperTallPlate(Bitmap bGlassEmpty, Bitmap bHopperClean, int W, int H) {
        int tallH = 1360;
        Bitmap tall = new Bitmap(W, tallH, PixelFormat.Format24bppRgb);

        using (Graphics g = Graphics.FromImage(tall)) {
            g.SmoothingMode = SmoothingMode.HighQuality;
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.Clear(Color.FromArgb(5, 11, 22));

            // 1. Place the clean Hopper & Exterior Barrel Shroud at y = 640..1360
            g.DrawImage(bHopperClean, 0, 640, W, H);

            // Softly blend top 24px of bHopperClean into #050b16 to guarantee a seamless join
            for (int y = 0; y < 24; y++) {
                double keep = SmoothStep(0.0, 24.0, (double)y);
                for (int x = 0; x < W; x++) {
                    Color c = tall.GetPixel(x, 640 + y);
                    int r = (int)Lerp(5, c.R, keep);
                    int gr = (int)Lerp(11, c.G, keep);
                    int b = (int)Lerp(22, c.B, keep);
                    tall.SetPixel(x, 640 + y, Color.FromArgb(r, gr, b));
                }
            }

            // 2. Place the empty Borosilicate Glass Beaker at (+54 X, +0 Y) for y = 0..475
            for (int y = 0; y < 480; y++) {
                double ny = (double)y / H;
                double vFade = 1.0 - SmoothStep(0.56, 0.66, ny);
                if (vFade <= 0.001) continue;

                for (int x = 0; x < W; x++) {
                    int srcX = x - 54;
                    if (srcX < 0 || srcX >= W) continue;

                    Color cGlass = bGlassEmpty.GetPixel(srcX, y);
                    Color cBg = tall.GetPixel(x, y);
                    int r = (int)Lerp(cBg.R, cGlass.R, vFade);
                    int gr = (int)Lerp(cBg.G, cGlass.G, vFade);
                    int b = (int)Lerp(cBg.B, cGlass.B, vFade);
                    tall.SetPixel(x, y, Color.FromArgb(r, gr, b));
                }
            }
        }
        return tall;
    }

    public static void RenderRawSequences(
        string assetsDir,
        string rawDesktopDir,
        string rawMobileDir,
        string rawHeroDir
    ) {
        Directory.CreateDirectory(rawDesktopDir);
        Directory.CreateDirectory(rawMobileDir);
        Directory.CreateDirectory(rawHeroDir);

        int DW = 1280;
        int DH = 720;
        int MW = 720;
        int MH = 960;

        string pSceneA  = Path.Combine(assetsDir, "scene_a_glass_empty.png");
        string pSceneBC = Path.Combine(assetsDir, "scene_bc_hopper_clean.png");
        string pSceneD  = Path.Combine(assetsDir, "scene_d_barrel_clean.png");
        string pSceneE  = Path.Combine(assetsDir, "scene_e_mold_closed_fill.jpg");
        string pSceneFG = Path.Combine(assetsDir, "scene_fg_mold_open_eject.jpg");
        string pSceneGH = Path.Combine(assetsDir, "scene_gh_gear_reveal.jpg");
        string pGlassFront = Path.Combine(assetsDir, "scene_a_glass_front.png");

        using (Bitmap rawA  = new Bitmap(pSceneA))
        using (Bitmap rawBC = new Bitmap(pSceneBC))
        using (Bitmap rawD  = new Bitmap(pSceneD))
        using (Bitmap rawE  = new Bitmap(pSceneE))
        using (Bitmap rawFG = new Bitmap(pSceneFG))
        using (Bitmap rawGH = new Bitmap(pSceneGH))
        using (Bitmap bA  = new Bitmap(rawA,  new Size(DW, DH)))
        using (Bitmap bBC = new Bitmap(rawBC, new Size(DW, DH)))
        using (Bitmap bTallGlassHopper = CreateUnifiedGlassToHopperTallPlate(bA, bBC, DW, DH))
        using (Bitmap bD  = new Bitmap(rawD,  new Size(DW, DH)))
        using (Bitmap bE  = new Bitmap(rawE,  new Size(DW, DH)))
        using (Bitmap bEEmpty = CreateEmptyMoldCavityPlate(bE))
        using (Bitmap bFG = new Bitmap(rawFG, new Size(DW, DH)))
        using (Bitmap bGH = new Bitmap(rawGH, new Size(DW, DH))) {

            SaveFrontGlassOverlay(bA, pGlassFront, DW, DH);

            ImageCodecInfo jpgCodec = null;
            foreach (ImageCodecInfo codec in ImageCodecInfo.GetImageEncoders()) {
                if (codec.FormatID == ImageFormat.Jpeg.Guid) { jpgCodec = codec; break; }
            }
            EncoderParameters jpgParams = new EncoderParameters(1);
            jpgParams.Param[0] = new EncoderParameter(Encoder.Quality, 96L);

            // ================================================================
            // 1. RENDER CLEAN HERO LOOP PLATES (hero-000001..000036)
            //    Live 60FPS pellets are composited cleanly inside & below glass in app.js
            // ================================================================
            int heroFrames = 36;
            for (int hf = 0; hf < heroFrames; hf++) {
                using (Bitmap hBmp = new Bitmap(DW, DH, PixelFormat.Format24bppRgb))
                using (Graphics g = Graphics.FromImage(hBmp)) {
                    g.SmoothingMode = SmoothingMode.HighQuality;
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;

                    g.DrawImage(
                        bTallGlassHopper,
                        new Rectangle(0, 0, DW, DH),
                        new Rectangle(0, 0, DW, DH),
                        GraphicsUnit.Pixel
                    );

                    string hPath = Path.Combine(rawHeroDir, string.Format("hero-{0:D6}.jpg", hf + 1));
                    hBmp.Save(hPath, jpgCodec, jpgParams);
                }
            }

            // ================================================================
            // 2. RENDER 180-FRAME CONTINUOUS MASTER STORYBOARD SEQUENCE
            // ================================================================
            int totalFrames = 180;
            for (int f = 0; f < totalFrames; f++) {
                using (Bitmap dBmp = new Bitmap(DW, DH, PixelFormat.Format24bppRgb))
                using (Graphics g = Graphics.FromImage(dBmp)) {
                    g.SmoothingMode = SmoothingMode.HighQuality;
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    g.Clear(Color.FromArgb(5, 11, 22));

                    double mobileFocusX = 0.72;

                    if (f < 60) {
                        // ----------------------------------------------------
                        // SCENE A (001..036) & SCENE B (037..060):
                        // Clean Empty Glass -> Camera Pans Down to Clean Hopper
                        // (camY: 0 -> 640 via SmoothStep(18, 54, f))
                        // ----------------------------------------------------
                        double camPanProgress = f < 18 ? 0.0 : SmoothStep(18.0, 54.0, (double)f);
                        int camY = (int)Lerp(0.0, 640.0, camPanProgress);

                        g.DrawImage(
                            bTallGlassHopper,
                            new Rectangle(0, 0, DW, DH),
                            new Rectangle(0, camY, DW, DH),
                            GraphicsUnit.Pixel
                        );

                        mobileFocusX = 0.76;

                    } else if (f < 82) {
                        // ----------------------------------------------------
                        // SCENE C (Frames 061..082): Mechanical Exploded-View Casing
                        // Split — Outer Stainless Shroud Panels Part Vertically to
                        // Reveal the Clean Screw Barrel Cutaway!
                        // ----------------------------------------------------
                        double t = (double)(f - 60) / 22.0;
                        double splitT = SmoothStep(0.10, 0.90, t);

                        g.DrawImage(bD, 0, 0, DW, DH);

                        if (splitT < 0.995) {
                            int splitLineY = (int)(DH * 0.54);
                            int upperShiftY = -(int)(splitT * splitLineY * 1.05);
                            int lowerShiftY = (int)(splitT * (DH - splitLineY) * 1.05);

                            float casingAlpha = (float)(1.0 - SmoothStep(0.65, 0.98, splitT));
                            ColorMatrix cm = new ColorMatrix();
                            cm.Matrix33 = casingAlpha;

                            using (ImageAttributes ia = new ImageAttributes()) {
                                ia.SetColorMatrix(cm, ColorMatrixFlag.Default, ColorAdjustType.Bitmap);

                                g.DrawImage(
                                    bBC,
                                    new Rectangle(0, upperShiftY, DW, splitLineY),
                                    0, 0, DW, splitLineY,
                                    GraphicsUnit.Pixel,
                                    ia
                                );

                                g.DrawImage(
                                    bBC,
                                    new Rectangle(0, splitLineY + lowerShiftY, DW, DH - splitLineY),
                                    0, splitLineY, DW, DH - splitLineY,
                                    GraphicsUnit.Pixel,
                                    ia
                                );
                            }
                        }

                        mobileFocusX = Lerp(0.75, 0.62, splitT);

                    } else if (f < 108) {
                        // ----------------------------------------------------
                        // SCENE D (Frames 083..108): Feeding & Plasticizing Inside
                        // the Screw Barrel Cutaway (Live 60FPS granules flow in app.js)
                        // ----------------------------------------------------
                        double t = (double)(f - 82) / 26.0;
                        double zoom = 1.05;
                        int zw = (int)(DW * zoom);
                        int zh = (int)(DH * zoom);
                        int panX = (int)((0.5 - t) * (zw - DW) * 0.88);
                        int ox = (DW - zw) / 2 + panX;
                        int oy = (DH - zh) / 2;
                        g.DrawImage(bD, ox, oy, zw, zh);

                        // Subtle melt flow shimmer advancing leftward into the nozzle cone
                        double meltWave = (t * 2.0) % 1.0;
                        int mwX = (int)(ox + zw * Lerp(0.46, 0.16, meltWave));
                        int mwY = (int)(oy + zh * 0.505);
                        using (GraphicsPath gp = new GraphicsPath()) {
                            gp.AddEllipse(mwX - 56, mwY - 26, 112, 52);
                            using (PathGradientBrush pgb = new PathGradientBrush(gp)) {
                                pgb.CenterColor = Color.FromArgb(85, 56, 189, 248);
                                pgb.SurroundColors = new Color[] { Color.FromArgb(0, 29, 140, 248) };
                                g.FillPath(pgb, gp);
                            }
                        }
                        mobileFocusX = Lerp(0.62, 0.44, t);

                    } else if (f < 134) {
                        // ----------------------------------------------------
                        // SCENE E (Frames 109..134): Mold Clamping Assembly &
                        // Progressive Cavity Filling (From Empty Steel to Full Gear)
                        // ----------------------------------------------------
                        double t = (double)(f - 108) / 26.0;
                        double trackT = SmoothStep(0.0, 0.22, t);
                        double fillT  = SmoothStep(0.18, 0.96, t);

                        if (trackT < 0.999) {
                            int barrelX = (int)(trackT * DW);
                            int moldX   = barrelX - DW;
                            g.DrawImage(bD, barrelX, 0, DW, DH);
                            g.DrawImage(bEEmpty, moldX, 0, DW, DH);
                        } else {
                            g.DrawImage(bEEmpty, 0, 0, DW, DH);

                            if (fillT > 0.005) {
                                int fillRightX = (int)(DW * Lerp(0.23, 0.74, fillT));
                                int fillLeftX  = (int)(DW * 0.22);
                                int fillW      = Math.Max(2, fillRightX - fillLeftX);
                                g.DrawImage(
                                    bE,
                                    new Rectangle(fillLeftX, 0, fillW, DH),
                                    new Rectangle(fillLeftX, 0, fillW, DH),
                                    GraphicsUnit.Pixel
                                );
                            }
                        }
                        mobileFocusX = 0.55;

                    } else if (f < 156) {
                        // ----------------------------------------------------
                        // SCENE F (Frames 135..156): Holding, Cooling Solidification,
                        // and Mold Halves Separating Along the Chrome Tie-Bars
                        // ----------------------------------------------------
                        double t = (double)(f - 134) / 22.0;

                        if (t < 0.48) {
                            double coolT = t / 0.48;
                            double zoom = 1.0 + coolT * 0.025;
                            int zw = (int)(DW * zoom);
                            int zh = (int)(DH * zoom);
                            g.DrawImage(bE, (DW - zw) / 2, (DH - zh) / 2, zw, zh);
                        } else {
                            double openT = SmoothStep(0.48, 1.0, t);
                            int slideOffset = (int)((1.0 - openT) * -46);
                            int splitX = (int)(DW * 0.46);
                            g.DrawImage(
                                bFG,
                                new Rectangle(0, 0, splitX, DH),
                                new Rectangle(0, 0, splitX, DH),
                                GraphicsUnit.Pixel
                            );
                            g.DrawImage(
                                bFG,
                                new Rectangle(splitX, 0, DW - splitX, DH),
                                new Rectangle(splitX - slideOffset, 0, DW - splitX, DH),
                                GraphicsUnit.Pixel
                            );
                        }
                        mobileFocusX = 0.58;

                    } else if (f < 170) {
                        // ----------------------------------------------------
                        // SCENE G (Frames 157..170): Finished Component Ejection
                        // ----------------------------------------------------
                        double t = (double)(f - 156) / 14.0;
                        double zoom = 1.0 + SmoothStep(0.0, 1.0, t) * 0.065;
                        int zw = (int)(DW * zoom);
                        int zh = (int)(DH * zoom);
                        int ox = (int)((DW - zw) * 0.63);
                        int oy = (int)((DH - zh) * 0.50);
                        g.DrawImage(bFG, ox, oy, zw, zh);
                        mobileFocusX = 0.62;

                    } else {
                        // ----------------------------------------------------
                        // SCENE H (Frames 171..180): Clean Photographic Reveal
                        // of the Finished Molded Blue Helical Spur Gear
                        // ----------------------------------------------------
                        double t = (double)(f - 170) / 10.0;
                        double zoom = 1.0 + SmoothStep(0.0, 1.0, t) * 0.04;
                        int zw = (int)(DW * zoom);
                        int zh = (int)(DH * zoom);
                        g.DrawImage(bGH, (DW - zw) / 2, (DH - zh) / 2, zw, zh);
                        mobileFocusX = 0.68;
                    }

                    // Save Desktop Raw Frame (1280x720)
                    string dFramePath = Path.Combine(rawDesktopDir, string.Format("raw-{0:D6}.jpg", f + 1));
                    dBmp.Save(dFramePath, jpgCodec, jpgParams);

                    // Save Mobile Portrait Raw Frame (720x960)
                    using (Bitmap mBmp = new Bitmap(MW, MH, PixelFormat.Format24bppRgb))
                    using (Graphics mg = Graphics.FromImage(mBmp)) {
                        mg.SmoothingMode = SmoothingMode.HighQuality;
                        mg.InterpolationMode = InterpolationMode.HighQualityBicubic;
                        mg.Clear(Color.FromArgb(5, 11, 22));

                        int targetDrawH = 760;
                        int targetDrawW = (int)(targetDrawH * ((double)DW / DH));
                        int focusPx = (int)(targetDrawW * mobileFocusX);
                        int drawX = (MW / 2) - focusPx;
                        drawX = Math.Min(0, Math.Max(MW - targetDrawW, drawX));
                        int drawY = 100;

                        mg.DrawImage(dBmp, drawX, drawY, targetDrawW, targetDrawH);

                        using (LinearGradientBrush topFade = new LinearGradientBrush(
                            new Point(0, drawY - 12),
                            new Point(0, drawY + 115),
                            Color.FromArgb(255, 5, 11, 22),
                            Color.FromArgb(0, 5, 11, 22))) {
                            topFade.WrapMode = WrapMode.TileFlipXY;
                            mg.FillRectangle(topFade, 0, drawY - 4, MW, 115);
                        }
                        using (LinearGradientBrush botFade = new LinearGradientBrush(
                            new Point(0, drawY + targetDrawH - 120),
                            new Point(0, drawY + targetDrawH + 12),
                            Color.FromArgb(0, 5, 11, 22),
                            Color.FromArgb(255, 5, 11, 22))) {
                            botFade.WrapMode = WrapMode.TileFlipXY;
                            mg.FillRectangle(botFade, 0, drawY + targetDrawH - 116, MW, 122);
                        }

                        string mFramePath = Path.Combine(rawMobileDir, string.Format("raw-{0:D6}.jpg", f + 1));
                        mBmp.Save(mFramePath, jpgCodec, jpgParams);
                    }
                }
            }
        }
    }
}
"@

$projectRoot = Split-Path -Parent $PSScriptRoot
$assetsDir = Join-Path $projectRoot "assets"
$scratchBuildDir = Join-Path $env:TEMP "vims_plastic_video_build"
$rawDesktopDir   = "$scratchBuildDir\raw_desktop"
$rawMobileDir    = "$scratchBuildDir\raw_mobile"
$rawHeroDir      = "$scratchBuildDir\raw_hero"

if (Test-Path $scratchBuildDir) { Remove-Item $scratchBuildDir -Recurse -Force }

Write-Output "Step 1/4: Synthesizing clean empty-glass, hopper, barrel & 180 master frames..."
[VimsNaturalPhotographicSynthesizer]::RenderRawSequences($assetsDir, $rawDesktopDir, $rawMobileDir, $rawHeroDir)

& (Join-Path $PSScriptRoot "encode_extract_and_zip.ps1")
