"""Writes ios/Corkboard.xcodeproj from what's in ios/Corkboard. Run it again when a file comes or goes: python3 tools/xcode.py"""
import hashlib, os
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'ios'); APP = os.path.join(HERE, 'Corkboard')
uid = lambda s: hashlib.md5(('corkboard ' + s).encode()).hexdigest()[:24].upper()
KIND = {'.swift': 'sourcecode.swift', '.xcassets': 'folder.assetcatalog', '.icon': 'folder.iconcomposer.icon', '.storyboard': 'file.storyboard', '.ttf': 'file', '.plist': 'text.plist.xml'}
files = sorted(f for f in os.listdir(APP) if os.path.splitext(f)[1] in KIND) + ['www'] + sorted('Fonts/' + f for f in os.listdir(f'{APP}/Fonts') if f.endswith('.ttf'))
code = [f for f in files if f.endswith('.swift')]; things = [f for f in files if not f.endswith(('.swift', '.plist'))]
q = lambda s: s if all(c.isalnum() or c in '._/' for c in s) else f'"{s}"'; name = os.path.basename
ref = lambda f: f'\t\t{uid("file " + f)} /* {name(f)} */ = {{isa = PBXFileReference; lastKnownFileType = {KIND.get(os.path.splitext(f)[1], "folder")}; {"name = " + q(name(f)) + "; " if "/" in f else ""}path = {q(f)}; sourceTree = "<group>"; }};'
build = lambda f, where: f'\t\t{uid("build " + f)} /* {name(f)} in {where} */ = {{isa = PBXBuildFile; fileRef = {uid("file " + f)} /* {name(f)} */; }};'
phase = lambda kind, which, where: f'''/* Begin PBX{kind}BuildPhase section */
\t\t{uid(kind)} /* {where} */ = {{
\t\t\tisa = PBX{kind}BuildPhase;
\t\t\tbuildActionMask = 2147483647;
\t\t\tfiles = (
''' + ''.join(f'\t\t\t\t{uid("build " + f)} /* {name(f)} in {where} */,\n' for f in which) + f'''\t\t\t);
\t\t\trunOnlyForDeploymentPostprocessing = 0;
\t\t}};
/* End PBX{kind}BuildPhase section */
'''
def config(what, which, settings): return f'\t\t{uid(what + which)} /* {which} */ = {{\n\t\t\tisa = XCBuildConfiguration;\n\t\t\tbuildSettings = {{\n' + ''.join(f'\t\t\t\t{k} = {v if all(c.isalnum() or c in "._/" for c in v) or v.startswith("(") else chr(34) + v + chr(34)};\n' for k, v in sorted(settings.items())) + f'\t\t\t}};\n\t\t\tname = {which};\n\t\t}};\n'
ALL = {'ALWAYS_SEARCH_USER_PATHS': 'NO', 'CLANG_ENABLE_MODULES': 'YES', 'CLANG_ENABLE_OBJC_ARC': 'YES', 'COPY_PHASE_STRIP': 'NO', 'ENABLE_STRICT_OBJC_MSGSEND': 'YES', 'ENABLE_USER_SCRIPT_SANDBOXING': 'YES', 'GCC_NO_COMMON_BLOCKS': 'YES', 'IPHONEOS_DEPLOYMENT_TARGET': '18.0', 'LOCALIZATION_PREFERS_STRING_CATALOGS': 'YES', 'SDKROOT': 'iphoneos'}
DEBUG = {**ALL, 'DEBUG_INFORMATION_FORMAT': 'dwarf', 'ENABLE_TESTABILITY': 'YES', 'GCC_OPTIMIZATION_LEVEL': '0', 'ONLY_ACTIVE_ARCH': 'YES', 'SWIFT_ACTIVE_COMPILATION_CONDITIONS': 'DEBUG', 'SWIFT_OPTIMIZATION_LEVEL': '-Onone'}
RELEASE = {**ALL, 'DEBUG_INFORMATION_FORMAT': 'dwarf-with-dsym', 'ENABLE_NS_ASSERTIONS': 'NO', 'SWIFT_COMPILATION_MODE': 'wholemodule', 'VALIDATE_PRODUCT': 'YES'}
THE_APP = {'ASSETCATALOG_COMPILER_APPICON_NAME': 'AppIcon', 'CODE_SIGN_STYLE': 'Automatic', 'CURRENT_PROJECT_VERSION': '3', 'GENERATE_INFOPLIST_FILE': 'NO', 'INFOPLIST_FILE': 'Corkboard/Info.plist', 'LD_RUNPATH_SEARCH_PATHS': '(\n\t\t\t\t\t"$(inherited)",\n\t\t\t\t\t"@executable_path/Frameworks",\n\t\t\t\t)',
           'MARKETING_VERSION': '0.2', 'PRODUCT_BUNDLE_IDENTIFIER': 'games.corkboard.app', 'PRODUCT_NAME': '$(TARGET_NAME)', 'SWIFT_APPROACHABLE_CONCURRENCY': 'YES', 'SWIFT_DEFAULT_ACTOR_ISOLATION': 'MainActor', 'SWIFT_VERSION': '5.0', 'TARGETED_DEVICE_FAMILY': '1,2'}
pair = lambda what, where: f'''\t\t{uid(what + "list")} /* Build configuration list for {where} */ = {{
\t\t\tisa = XCConfigurationList;
\t\t\tbuildConfigurations = (
\t\t\t\t{uid(what + "Debug")} /* Debug */,
\t\t\t\t{uid(what + "Release")} /* Release */,
\t\t\t);
\t\t\tdefaultConfigurationIsVisible = 0;
\t\t\tdefaultConfigurationName = Release;
\t\t}};
'''
out = f'''// !$*UTF8*$!
{{
	archiveVersion = 1;
	classes = {{
	}};
	objectVersion = 56;
	objects = {{

/* Begin PBXBuildFile section */
{chr(10).join([build(f, 'Sources') for f in code] + [build(f, 'Resources') for f in things])}
/* End PBXBuildFile section */

/* Begin PBXFileReference section */
		{uid('product')} /* Corkboard.app */ = {{isa = PBXFileReference; explicitFileType = wrapper.application; includeInIndex = 0; path = Corkboard.app; sourceTree = BUILT_PRODUCTS_DIR; }};
{chr(10).join(ref(f) for f in files)}
/* End PBXFileReference section */

/* Begin PBXFrameworksBuildPhase section */
		{uid('frameworks')} /* Frameworks */ = {{
			isa = PBXFrameworksBuildPhase;
			buildActionMask = 2147483647;
			files = (
			);
			runOnlyForDeploymentPostprocessing = 0;
		}};
/* End PBXFrameworksBuildPhase section */

/* Begin PBXGroup section */
		{uid('top')} = {{
			isa = PBXGroup;
			children = (
				{uid('group')} /* Corkboard */,
				{uid('products')} /* Products */,
			);
			sourceTree = "<group>";
		}};
		{uid('group')} /* Corkboard */ = {{
			isa = PBXGroup;
			children = (
{chr(10).join(f'				{uid("file " + f)} /* {name(f)} */,' for f in files)}
			);
			path = Corkboard;
			sourceTree = "<group>";
		}};
		{uid('products')} /* Products */ = {{
			isa = PBXGroup;
			children = (
				{uid('product')} /* Corkboard.app */,
			);
			name = Products;
			sourceTree = "<group>";
		}};
/* End PBXGroup section */

/* Begin PBXNativeTarget section */
		{uid('target')} /* Corkboard */ = {{
			isa = PBXNativeTarget;
			buildConfigurationList = {uid('applist')} /* Build configuration list for PBXNativeTarget "Corkboard" */;
			buildPhases = (
				{uid('Sources')} /* Sources */,
				{uid('frameworks')} /* Frameworks */,
				{uid('Resources')} /* Resources */,
			);
			buildRules = (
			);
			dependencies = (
			);
			name = Corkboard;
			productName = Corkboard;
			productReference = {uid('product')} /* Corkboard.app */;
			productType = "com.apple.product-type.application";
		}};
/* End PBXNativeTarget section */

/* Begin PBXProject section */
		{uid('project')} /* Project object */ = {{
			isa = PBXProject;
			attributes = {{
				BuildIndependentTargetsInParallel = 1;
				LastSwiftUpdateCheck = 2700;
				LastUpgradeCheck = 2700;
				TargetAttributes = {{
					{uid('target')} = {{
						CreatedOnToolsVersion = 27.0;
					}};
				}};
			}};
			buildConfigurationList = {uid('projectlist')} /* Build configuration list for PBXProject "Corkboard" */;
			compatibilityVersion = "Xcode 14.0";
			developmentRegion = en;
			hasScannedForEncodings = 0;
			knownRegions = (
				en,
				Base,
			);
			mainGroup = {uid('top')};
			productRefGroup = {uid('products')} /* Products */;
			projectDirPath = "";
			projectRoot = "";
			targets = (
				{uid('target')} /* Corkboard */,
			);
		}};
/* End PBXProject section */

{phase('Resources', things, 'Resources')}
{phase('Sources', code, 'Sources')}
/* Begin XCBuildConfiguration section */
{config('project', 'Debug', DEBUG)}{config('project', 'Release', RELEASE)}{config('app', 'Debug', THE_APP)}{config('app', 'Release', THE_APP)}/* End XCBuildConfiguration section */

/* Begin XCConfigurationList section */
{pair('project', 'PBXProject "Corkboard"')}{pair('app', 'PBXNativeTarget "Corkboard"')}/* End XCConfigurationList section */
	}};
	rootObject = {uid('project')} /* Project object */;
}}
'''
to = f'{HERE}/Corkboard.xcodeproj'; os.makedirs(to, exist_ok=True); open(f'{to}/project.pbxproj', 'w').write(out)
# A scheme, so that it's there for everybody who opens the project
os.makedirs(f'{to}/xcshareddata/xcschemes', exist_ok=True)
it = f'''<BuildableReference BuildableIdentifier = "primary" BlueprintIdentifier = "{uid('target')}" BuildableName = "Corkboard.app" BlueprintName = "Corkboard" ReferencedContainer = "container:Corkboard.xcodeproj"></BuildableReference>'''
open(f'{to}/xcshareddata/xcschemes/Corkboard.xcscheme', 'w').write(f'''<?xml version="1.0" encoding="UTF-8"?>
<Scheme LastUpgradeVersion = "2700" version = "1.7">
   <BuildAction parallelizeBuildables = "YES" buildImplicitDependencies = "YES">
      <BuildActionEntries>
         <BuildActionEntry buildForTesting = "YES" buildForRunning = "YES" buildForProfiling = "YES" buildForArchiving = "YES" buildForAnalyzing = "YES">
            {it}
         </BuildActionEntry>
      </BuildActionEntries>
   </BuildAction>
   <LaunchAction buildConfiguration = "Debug" selectedDebuggerIdentifier = "Xcode.DebuggerFoundation.Debugger.LLDB" selectedLauncherIdentifier = "Xcode.DebuggerFoundation.Launcher.LLDB" launchStyle = "0" useCustomWorkingDirectory = "NO" ignoresPersistentStateOnLaunch = "NO" debugDocumentVersioning = "YES" debugServiceExtension = "internal" allowLocationSimulation = "YES">
      <BuildableProductRunnable runnableDebuggingMode = "0">
         {it}
      </BuildableProductRunnable>
   </LaunchAction>
   <ArchiveAction buildConfiguration = "Release" revealArchiveInOrganizer = "YES"></ArchiveAction>
</Scheme>
''')
print(f'{len(code)} files of Swift, {len(things)} other things')
