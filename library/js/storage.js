(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"},
		{src:"library/images/storage_atlas_19.png", id:"storage_atlas_19"},
		{src:"library/images/storage_atlas_20.png", id:"storage_atlas_20"},
		{src:"library/images/storage_atlas_21.png", id:"storage_atlas_21"},
		{src:"library/images/storage_atlas_22.png", id:"storage_atlas_22"},
		{src:"library/images/storage_atlas_23.png", id:"storage_atlas_23"},
		{src:"library/images/storage_atlas_24.png", id:"storage_atlas_24"},
		{src:"library/images/storage_atlas_25.png", id:"storage_atlas_25"},
		{src:"library/images/storage_atlas_26.png", id:"storage_atlas_26"},
		{src:"library/images/storage_atlas_27.png", id:"storage_atlas_27"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,0,835,946]]},
		{name:"storage_atlas_2", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_5", frames: [[0,0,641,813]]},
		{name:"storage_atlas_6", frames: [[0,0,701,740]]},
		{name:"storage_atlas_7", frames: [[0,0,643,786],[645,0,573,829]]},
		{name:"storage_atlas_8", frames: [[0,0,682,677],[684,0,483,899]]},
		{name:"storage_atlas_9", frames: [[504,596,725,531],[504,0,652,594],[0,0,502,780]]},
		{name:"storage_atlas_10", frames: [[608,0,610,586],[0,669,606,590],[0,0,540,667],[608,588,687,508]]},
		{name:"storage_atlas_11", frames: [[0,605,580,580],[569,0,562,557],[582,559,489,639],[0,0,567,603]]},
		{name:"storage_atlas_12", frames: [[599,547,615,464],[0,0,686,450],[0,452,597,503],[688,0,556,545]]},
		{name:"storage_atlas_13", frames: [[491,538,467,562],[0,0,530,536],[0,538,489,545],[532,0,691,402]]},
		{name:"storage_atlas_14", frames: [[0,0,475,537],[477,0,382,622],[0,1081,1200,200],[0,539,460,540]]},
		{name:"storage_atlas_15", frames: [[0,0,453,504],[0,506,475,458],[477,431,513,397],[455,0,480,429],[477,830,504,402]]},
		{name:"storage_atlas_16", frames: [[0,412,469,411],[514,758,461,399],[480,0,501,390],[480,392,534,364],[0,0,478,410],[0,825,512,370]]},
		{name:"storage_atlas_17", frames: [[878,0,420,420],[456,0,420,420],[513,853,500,300],[513,422,382,429],[0,0,454,401],[0,422,498,340],[0,764,511,323],[897,422,340,420]]},
		{name:"storage_atlas_18", frames: [[443,0,435,319],[773,360,353,312],[0,322,381,294],[0,618,391,286],[443,321,328,406],[0,0,441,320],[880,0,376,358],[0,906,1200,93],[0,1001,380,280],[382,1001,380,280]]},
		{name:"storage_atlas_19", frames: [[0,0,341,302],[343,0,323,301],[0,304,465,190],[668,289,383,237],[492,892,439,192],[492,1086,439,192],[668,0,324,287],[0,496,490,180],[492,528,490,180],[0,678,490,180],[0,860,490,180],[0,1042,490,180],[492,710,490,180]]},
		{name:"storage_atlas_20", frames: [[0,970,450,184],[441,0,450,184],[441,186,450,184],[441,372,450,184],[441,558,450,184],[452,744,450,184],[452,930,450,184],[0,0,439,192],[0,194,439,192],[0,388,439,192],[0,582,439,192],[0,776,439,192],[893,0,237,347],[893,349,280,280],[904,631,280,280],[904,913,280,280]]},
		{name:"storage_atlas_21", frames: [[0,1110,435,180],[437,928,435,180],[0,928,435,180],[282,564,435,180],[719,564,435,180],[282,746,435,180],[719,746,435,180],[0,0,280,280],[282,0,280,280],[564,0,280,280],[846,0,280,280],[0,282,280,280],[282,282,280,280],[564,282,280,280],[846,282,280,280],[0,564,280,280],[874,928,320,240]]},
		{name:"storage_atlas_22", frames: [[708,0,343,209],[385,1094,409,167],[796,1102,409,167],[322,198,381,194],[0,1094,383,185],[322,0,384,196],[567,736,303,233],[872,736,387,182],[705,211,413,173],[322,394,413,173],[737,386,413,173],[737,561,413,173],[152,569,413,173],[152,744,413,173],[152,919,413,173],[872,920,380,180],[0,484,150,500],[0,0,320,240],[0,242,320,240]]},
		{name:"storage_atlas_23", frames: [[0,915,437,149],[439,1052,326,190],[439,858,325,192],[0,1066,328,198],[0,0,409,167],[0,169,409,167],[411,0,409,167],[0,338,409,167],[411,169,409,167],[0,733,376,180],[306,521,375,167],[378,690,377,166],[411,338,375,181],[788,474,264,231],[0,507,304,224],[766,707,295,203],[822,0,298,229],[767,912,390,152],[767,1066,390,152],[822,231,267,241]]},
		{name:"storage_atlas_24", frames: [[418,560,203,233],[419,308,206,250],[627,329,327,156],[784,154,327,173],[627,487,323,155],[223,797,217,219],[942,655,352,130],[942,787,352,130],[442,795,352,130],[302,1018,319,143],[796,919,319,141],[956,329,322,156],[623,644,317,148],[207,556,209,239],[782,1062,238,188],[207,308,210,246],[0,308,205,273],[0,1020,300,161],[1022,1062,246,178],[952,487,300,166],[623,927,157,288],[0,0,390,152],[392,0,390,152],[784,0,390,152],[0,154,390,152],[392,154,390,152],[0,797,221,221]]},
		{name:"storage_atlas_25", frames: [[1043,386,240,120],[390,764,260,120],[742,799,260,110],[873,1034,112,245],[987,1034,204,133],[922,0,226,157],[510,132,246,148],[781,264,230,137],[134,153,158,252],[290,0,322,130],[614,0,306,130],[1150,0,142,205],[325,460,188,163],[515,562,188,163],[0,981,219,151],[504,1140,256,117],[0,708,126,271],[0,153,132,307],[539,422,237,138],[0,462,141,244],[1013,264,243,120],[873,911,229,121],[987,1169,219,120],[705,647,237,126],[539,282,240,138],[0,1134,240,137],[294,314,243,144],[758,159,311,103],[294,132,214,180],[742,911,129,219],[1141,647,147,197],[0,0,288,151],[483,886,257,120],[504,1008,236,130],[781,403,260,120],[778,525,260,120],[143,642,260,120],[128,764,260,120],[1040,525,260,120],[221,886,260,120],[221,1008,260,120],[143,460,180,180],[944,647,195,150],[242,1130,260,120]]},
		{name:"storage_atlas_26", frames: [[938,274,180,100],[273,1218,224,80],[418,363,87,213],[249,584,205,112],[0,348,204,125],[0,475,171,146],[249,698,117,190],[1120,274,98,171],[499,1155,107,143],[712,1207,182,81],[706,341,183,90],[344,0,217,116],[471,751,144,115],[790,0,206,118],[563,0,225,110],[0,950,211,114],[0,833,210,115],[0,234,228,112],[507,462,104,173],[343,118,159,153],[617,751,114,142],[121,623,126,190],[984,817,111,140],[896,1207,189,77],[206,363,210,112],[765,120,178,109],[368,698,101,210],[0,0,113,232],[173,477,220,105],[998,90,222,109],[608,1155,102,145],[647,112,116,170],[600,284,104,175],[0,623,119,208],[613,461,113,159],[230,273,268,88],[613,622,269,63],[471,687,269,62],[0,1218,271,71],[945,201,270,71],[0,1066,273,88],[115,0,227,115],[974,959,165,92],[115,117,226,115],[765,231,171,108],[338,910,123,128],[1105,447,123,128],[1104,577,123,128],[463,998,123,128],[728,433,123,131],[588,1025,123,128],[713,1077,123,128],[868,687,123,128],[733,817,124,128],[471,868,124,128],[597,895,124,128],[723,947,124,128],[853,433,124,128],[859,817,123,128],[849,947,123,128],[979,376,124,128],[838,1077,123,128],[963,1077,123,128],[0,1156,400,60],[1088,1053,120,120],[1088,1175,120,120],[979,506,123,128],[507,260,91,200],[213,890,123,128],[742,687,124,128],[504,118,141,140],[998,0,275,88],[1097,707,120,120],[1097,829,120,120]]},
		{name:"storage_atlas_27", frames: [[825,882,80,100],[88,882,80,100],[122,0,120,120],[0,0,120,120],[367,347,354,30],[366,0,120,120],[244,0,120,120],[1095,0,92,152],[507,122,89,142],[413,122,92,142],[1001,977,59,50],[61,984,59,50],[122,991,59,50],[183,991,59,50],[244,991,59,50],[0,945,59,50],[940,977,59,50],[0,122,269,50],[825,387,176,56],[772,66,180,76],[0,348,176,60],[188,285,177,63],[170,969,304,20],[1149,251,76,145],[994,0,99,142],[1102,162,102,52],[1206,162,61,51],[659,379,61,51],[748,460,61,51],[926,559,61,51],[354,615,61,51],[828,666,61,51],[170,882,61,51],[280,379,186,56],[372,266,186,61],[908,154,192,61],[960,251,187,61],[0,285,186,61],[560,285,189,60],[1189,0,82,160],[0,174,229,11],[1003,387,56,47],[1003,436,56,47],[305,991,56,47],[363,991,56,47],[421,991,56,47],[479,992,56,47],[537,996,56,47],[609,90,153,88],[598,180,158,63],[267,551,152,62],[909,314,151,71],[751,285,156,71],[609,0,161,88],[772,0,220,64],[271,122,140,94],[89,678,116,78],[599,681,116,78],[354,702,116,78],[472,714,116,78],[207,722,116,78],[828,722,116,78],[946,733,116,78],[1064,733,116,78],[1182,733,116,78],[0,758,116,78],[590,761,116,78],[708,761,116,78],[748,559,87,105],[837,559,87,105],[176,571,87,105],[636,574,87,105],[421,595,87,105],[510,607,87,105],[325,782,116,78],[443,794,116,78],[118,802,116,78],[826,802,116,78],[944,813,116,78],[1062,813,116,78],[1180,813,86,105],[265,615,87,105],[0,838,86,105],[926,615,87,105],[561,841,86,105],[1015,626,87,105],[1104,626,87,105],[649,841,86,105],[1193,626,87,105],[737,841,86,105],[0,638,87,105],[307,862,86,105],[0,410,87,112],[89,410,87,112],[280,437,87,112],[369,437,87,112],[825,445,87,112],[914,445,87,112],[178,457,87,112],[659,460,87,112],[458,481,87,112],[547,493,87,112],[1003,501,87,112],[1092,512,87,112],[88,524,86,112],[570,379,87,112],[1181,512,86,112],[1117,398,87,112],[0,524,86,112],[1206,398,87,112],[395,874,96,86],[725,666,101,90],[907,893,92,82],[1001,893,91,82],[1094,920,91,82],[1187,920,91,82],[908,217,360,32],[0,218,360,32],[598,251,360,32],[748,513,40,40],[723,358,100,100],[178,350,100,105],[493,874,63,116],[236,802,69,131],[1062,314,53,185],[1227,251,70,143],[764,144,142,89],[207,678,40,40],[118,758,40,40],[160,758,40,40],[595,996,40,40],[637,996,40,40],[679,996,40,40],[721,996,40,40],[763,996,40,40],[805,996,40,40],[847,996,40,40],[558,984,380,10],[488,0,119,120],[0,252,370,31],[468,379,100,100]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.animation_rubbing_1_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_rubbing_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_rubbing_3_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bg0 = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.body_pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.cancel_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.check_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.credits_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.eyebrows = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.free_games_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bag1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bag2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl1_body = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bot1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bot2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bot3 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bot4 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bot5 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bot6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bot7 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.girl1_bot8 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl1_glasses1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hat1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hb0 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hb1 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hb2 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hb3 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hb4 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hb5 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hb6 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_head = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hf0 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hf1 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hf2 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hf3 = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hf4 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hf5 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl1_hf6 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacket1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacket2 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacket3 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacket4 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacket5 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacket6 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacket7 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacket8 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacketb1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacketb2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacketb3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacketb4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacketb5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacketb6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacketb7 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl1_jacketb8 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lash0 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lash1 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lash2 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lash3 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lash4 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lash5 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lash6 = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lips0 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lips1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lips2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lips3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lips4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lips5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.girl1_lips6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.girl1_rouge1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.girl1_rouge2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.girl1_rouge3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.girl1_rouge4 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl1_rouge5 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.girl1_rouge6 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.girl1_scarf01 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.girl1_sh1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.girl1_sh2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.girl1_sh3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.girl1_sh4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.girl1_sh5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.girl1_sh6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.girl1_shad0 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl1_shad1 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl1_shad2 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl1_shad3 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl1_shad4 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl1_shad5 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.girl1_shad6 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.girl1_socks01 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.girl1_socks1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.girl1_top1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.girl1_top2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.girl1_top3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.girl1_top4 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.girl1_top5 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.girl1_top6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.girl1_top7 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.girl1_top8 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bag1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bag2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.girl2_body = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bot1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bot2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bot3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bot4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bot5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bot6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bot7 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.girl2_bot8 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.girl2_eyebrows = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.girl2_glasses1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hand1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hand2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hb0 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hb1 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hb2 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hb3 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hb4 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hb5 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hb6 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl2_head = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hf0 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hf1 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hf2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hf3 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hf4 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hf5 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl2_hf6 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacket1 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacket2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacket3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacket4 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacket5 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacket6 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacket7 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacket8 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacketb1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacketb2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacketb3 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacketb4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacketb5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacketb6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacketb7 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.girl2_jacketb8 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lash0 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lash1 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lash2 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lash3 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lash4 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lash5 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lash6 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lips0 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lips1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lips2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lips3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lips4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lips5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.girl2_lips6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.girl2_sh1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.girl2_sh2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.girl2_sh3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.girl2_sh4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.girl2_sh5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.girl2_sh6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.girl2_sh7 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.girl2_shad0 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl2_shad1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl2_shad2 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.girl2_shad3 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.girl2_shad4 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.girl2_shad5 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.girl2_shad6 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.girl2_socks1 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.girl2_top1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.girl2_top2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.girl2_top3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.girl2_top4 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.girl2_top5 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.girl2_top6 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.girl2_top7 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.girl2_top8 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bag1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bag2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bag3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.girl3_body = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bot1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bot2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bot3 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bot4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bot5 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bot6 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bot7 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.girl3_bot8 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.girl3_eyebrows = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.girl3_glasses1 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hb0 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hb1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hb2 = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hb3 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hb4 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hb5 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hb6 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl3_head = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hf0 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hf1 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hf2 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hf3 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hf4 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hf5 = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.girl3_hf6 = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacket1 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacket2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacket3 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacket4 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacket5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacket6 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacket7 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacket8 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacketb1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacketb2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacketb3 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacketb4 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacketb5 = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacketb6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacketb7 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.girl3_jacketb8 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lash0 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lash1 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lash2 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lash3 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lash4 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lash5 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lash6 = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lips0 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lips1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lips2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lips3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lips4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lips5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.girl3_lips6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.girl3_rouge1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.girl3_rouge2 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.girl3_rouge3 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.girl3_rouge4 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.girl3_rouge5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.girl3_rouge6 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.girl3_scarf1 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh1cl = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh2cl = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh3cl = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh4cl = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh5cl = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.girl3_sh6cl = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.girl3_shad0 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.girl3_shad1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.girl3_shad2 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.girl3_shad3 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.girl3_shad4 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.girl3_shad5 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.girl3_shad6 = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.girl3_socks1 = function() {
	this.spriteSheet = ss["storage_atlas_23"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.girl3_top1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.girl3_top2 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.girl3_top3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.girl3_top4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.girl3_top5 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.girl3_top6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.girl3_top7 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.girl3_top8 = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.hanger_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin1g2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin2g2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin3g2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin4g2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin5g2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.ico_eyelin6g2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_lash1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_lash2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_lash3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_lash4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_lash5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_lash6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_shad1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_shad2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_shad3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_shad4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_shad5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.ico_g3_shad6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg1_1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg1_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg1_3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg1_4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg1_5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg1_6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg2_1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg2_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg2_3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg2_4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg2_5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg2_6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg3_1 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg3_2 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg3_3 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg3_4 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg3_5 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.ico_hairg3_6 = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_g1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_g2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_g3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_g4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_g5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_g6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_h2_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_h2_2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_h2_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_h2_4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_h2_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.ico_lash1_h2_6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b1g1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(93);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b1g2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(94);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b1g3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(95);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b1g4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(96);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b1g5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(97);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b1g6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(98);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(99);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(100);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(101);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(102);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_b6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(103);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_g3_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(104);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_g3_2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(105);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_g3_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(106);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_g3_4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(107);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_g3_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(108);
}).prototype = p = new cjs.Sprite();



(lib.ico_lipst_g3_6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(109);
}).prototype = p = new cjs.Sprite();



(lib.ico_rouge_h1_1 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(110);
}).prototype = p = new cjs.Sprite();



(lib.ico_rouge_h1_2 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(111);
}).prototype = p = new cjs.Sprite();



(lib.ico_rouge_h1_3 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(112);
}).prototype = p = new cjs.Sprite();



(lib.ico_rouge_h1_4 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(113);
}).prototype = p = new cjs.Sprite();



(lib.ico_rouge_h1_5 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(114);
}).prototype = p = new cjs.Sprite();



(lib.ico_rouge_h1_6 = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(115);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_0_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_1_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(116);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(117);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_3_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(118);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(119);
}).prototype = p = new cjs.Sprite();



(lib.instruction_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.location_0_4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.location_0_5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.location_0_6_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.location_1_5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.location_1_6_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.logo_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(120);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(121);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(122);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(123);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(124);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(125);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(126);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_2_img = function() {
	this.spriteSheet = ss["storage_atlas_24"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.more_games_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.next_2_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.next_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(127);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(128);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(129);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(130);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(131);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(132);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(133);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(134);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(135);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(136);
}).prototype = p = new cjs.Sprite();



(lib.photo_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.pipe_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(137);
}).prototype = p = new cjs.Sprite();



(lib.play_again_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.play_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.play_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.redirect_3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.set_1_5_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.set_1_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.set_2_5_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.set_2_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.set_3_5_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.set_3_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(138);
}).prototype = p = new cjs.Sprite();



(lib.set_4_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.shadow = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.shadow_decor_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.shelf_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(139);
}).prototype = p = new cjs.Sprite();



(lib.skip_img = function() {
	this.spriteSheet = ss["storage_atlas_25"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_26"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.table_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.title_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.title_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_27"];
	this.gotoAndStop(140);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.redirect_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A4/SvMAAAgldMAx/AAAMAAAAldg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_3_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-160,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,320,240);
p.frameBounds = [rect];


(lib.play_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_redirect_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.cancel_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cancel_redirect_img();
	this.instance.setTransform(-120,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-60,240,120);
p.frameBounds = [rect];


(lib.preloader_32_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().p("AgQARQgIgIAAgJQAAgJAIgHQAHgIAJAAQAKAAAHAIQAIAHAAAJQAAAJgIAIQgHAIgKAAQgJAAgHgIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-2.5,-2.5,5,5);
p.frameBounds = [rect];


(lib.preloader_30_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().p("AGNBOQgUgLgNgWQgMgVAAgYQAAghAXgaQAbgeAqAAQAXABASAIQARAHAQARIgXAWQgWgWgdAAQgZAAgRAQQgSARABAXQgBAYATARQARARAbABQAQgBAMgGQALgIAIgPIgyAAIAAgdIBWAAIAAAGQAAAWgMAUQgLAVgTAKQgSAKgZABQgbAAgVgMgAmXA/QgagaAAglQAAgXALgVQAMgUAWgMQAUgNAZAAQAjAAAbAbQAaAaAAAkQAAAmgaAZQgaAagkABQgoAAgYgbgAmAgoQgRAQAAAYQABAdAUAQQAQANAVAAQAWAAARgRQAQgRAAgYQAAgWgQgSQgRgQgXAAQgYAAgQAQgAEhBWIhJhvIAABvIghAAIAAirIAgAAIBJBwIAAhwIAhAAIAACrgABzBWIAAirIAgAAIAACrgAgwBWIAAirIAnAAQAjAAASAKQASAJAMAWQAMAUAAAaQAAATgHARQgGARgMALQgMALgNAEQgOAEgeABgAgQA2IAQAAQAUAAAKgGQALgEAFgNQAHgMAAgSQgBgZgPgPQgNgOgdAAIgLAAgAhrBWIgOgkIhFAAIgPAkIgiAAIBDirIAhAAIBCCrgAizASIAuAAIgWg4gAoRBWIAAirIAgAAIAACLIAwAAIAAAgg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-9,106.1,18);
p.frameBounds = [rect];


(lib.preloader_27_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0.686)","rgba(255,255,255,0)"],[0,0.525,1],0,0,0,0,0,13).s().p("AgCAIIhwAzIBrg9Ig0hwIA9BrIBxg0IhrA9IAzBxg");
	this.shape.setTransform(11.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,23,23);
p.frameBounds = [rect];


(lib.preloader_25_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","rgba(255,255,255,0.686)","rgba(255,255,255,0)"],[0,0.525,1],0,-0.1,0,0,-0.1,18.2).s().p("AgHAIIisgIICsgHIAHisIAICsICsAHIisAIIgICsg");
	this.shape.setTransform(18,18);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36,36);
p.frameBounds = [rect];


(lib.preloader_23_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgdAeQgMgNAAgRQAAgQAMgNQANgMAQAAQARAAANAMQAMANAAAQQAAARgMANQgNAMgRAAQgQAAgNgMg");
	this.shape.setTransform(4.3,4.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,8.5,8.5);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgD5Au4MAAAhdvIHzAAMAAABdvg");
	this.shape.setTransform(25,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,600);
p.frameBounds = [rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FCB9D5","#FEF5F9"],[0,1],5.7,-217.9,-4.2,159.7).s().p("Eg+fAu4MAAAhdvMB8/AAAMAAABdvg");
	this.shape.setTransform(400,300,1.5,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0,0.467,1],-49.9,0,50,0).s().p("AnzPnIAA/NIPnAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-100,100,200);
p.frameBounds = [rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().rr(-90,-40,180,80,40);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-40,180,80);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#DE0044").s().p("ADkDHQgMAAgKgEQgKgEgHgJQgFgIgBgNQABgRAKgMQAJgLAPgIQAPgIAQgEIAEgWQgNAOgMAFQgMAEgKgBQgTABgMgMQgJgJgCgPIgIAKQgOAQgPAFQgOAFgLgBQgRAAgKgJQgKgJgDgSQgFAJgJAIQgJAJgLAFQgLAFgOAAQgMABgLgHQgNgGgHgOIgEgKIgJALQgPAPgPAGQgQAFgKgBQgTABgMgMQgMgMAAgYIAAgNIACgNIAsjHIA7gIIguDWIgCAHIAAAGQAAAIAEAEQAFADAHAAQAMgBAKgJQAFgFAEgHIAAgDQAAgVAGgWQAGgYANgWQANgWASgOQASgNAbAAQAQAAAJAFQAHAGABAJIAAADIAEgWIA5AAIgdCGIgBAHIAAAGQAAAJADAEQAFAEAIAAQAMAAAIgLQAIgLAFgPIAAAAIAbh/IA6AAIgdCGIgBAFIAAAFQAAAHACAGQADAFAHAAQAKAAAIgKQAJgJAEgOIAciBIA6AAIgpC4QANgEAJgHQAJgHAIgLQAGgLAGgRIARAAQgHAagNAPQgMAPgNAHQgNAIgNADIgGAdQgGAcgMAPQgMAPgOAFQgNAGgMAAIgDgBgADhCCQgJAEgFAHQgFAGAAAIQAAAEADAFQADAEAHAAQAGAAAHgJQAGgJAEgSIACgLQgKADgJAGgAAqhAQgKALgHASQgIARgEASQgEARAAAPQAAAPADAHQAEAGAEABQAGACADAAQAHAAAGgEQAHgEAFgIQAFgIADgLIAUhYQAAgDgCgEQgBgDgEgDQgDgDgHAAQgNAAgKAMgAlVBjIA2j8IA8gIIgdCGQAQgCANgJQAMgJAJgPQAKgOAFgRQAFgRAAgQQAAgPgEgMQgGgNgKgHQgMgHgRAAQgxAAgbAaQgbAZgBAtQAAALABAFIADAIIACAEQgVAAgLgIQgLgKAAgVQABgUAMgTQAMgSAUgPQAVgOAYgJQAZgJAZAAQAhABAVALQAVAKAJASQALASgBAVQABAUgJASQgHATgPAQQgPAPgVAKQgWAJgbAAIgCAAIgYBwg");
	this.shape.setTransform(0,3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.7,-17,75.5,40);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FC7FA6","#FFFFFF"],[0,1],20,25,20,-25).s().rr(-75,-25,150,50,25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-25,150,50);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().rr(-80,-30,160,60,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-30,160,60);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().rr(-160,-25,320,50,25);
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,320,50);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(0,0,0,0.2)","rgba(255,255,255,0)"],[0,1],0,15,0,-14.9).s().p("A3bCVIAAkqMAu2AAAIAAEqg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_5_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.682)").s().p("EgnoAnpQwbwbAA3OQAA3NQbwbQQbwbXNAAQXOAAQbQbQQbQbAAXNQAAXOwbQbQwbQb3OAAQ3NAAwbwbg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-358.8,-358.8,717.6,717.6);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A3bCVIAAkqMAu2AAAIAAEqg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_4_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AQRZHQjYBFjTg0Qjjg4hTirQgsBJhZA0QhTAwhmAUQhmAUhggMQhjgLhCgrQg/AchfAYQiJAjhZgMQh+gQgxhrQgjApg6AkQg4AjhEAYQizA/iugfQjEgkg9iQQgkhPAUhTQA9j6Adj1QAjkvgejEQhKAXhBgCQh3gDhHhTQjjDOkWBZQktBhkQhJQl+hlgJjlQgEgwARhaQAYh0A2j9QiZg5hkiDQhxiVALi3IABAAQAGilB9iZQCPitEQiAQCwhTDNguQDhgzDLAHQHxARC1FZQDvhkCgBaQB2hPCBAAQCOAABVBlQCehuCwgeQB/gWB0AbQCBAeBSBUQBLg9BsgpQBugqBugKQEGgYBvCcQBVg1BtgeQBwgfBrADIAkhkQDEiXBLgkQCPhGC2AUQCTARBUBbQBVBcACCSQBsiID8AiQCRAUBbBAQBrBLAQB/QDAABBuB8QCbgvClA4QCYA0BUCLQBNCAAFCyQAFCshACtQhCCyh8CCIAAABQjIDvktBEIAeBjIhfBbIguAPQi9A9hJAOQiXAdhtgmQhYgfhChLIhDBIIghAAQAnDOhGDXQhIDaicCOQgxA4g4ArQidB2i+AOQgaACgZAAQijAAiQhSg");
	this.shape.setTransform(0,17.5,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.008)").s().p("EgiWAPnIAA/NMBEtAAAIAAfNg");
	this.shape_1.setTransform(0,17.6);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-82.4,440,200);
p.frameBounds = [rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#BD255E").s().p("AAUCVIgUgUIgSAUI0yAAQg/ABgrgtQgsgsgBg9QABg9AsgrQArgsA/gBIUxAAIATAUIAUgUIUyAAQA9ABAsAsQAtArgBA9QABA9gtAsQgsAtg9gBg");
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,30);
p.frameBounds = [rect];


(lib.preloader_3_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#323232","#4C4C4C"],[0,1],0,-5.7,0,5.1).s().p("Ailg4QAcgEA7APQA/AQAPgBQAQABA/gQQA7gPAcAEQgHAsghBEQhGgnhMAIQg1AGgzAbQgihIgHgqg");
	this.shape.setTransform(-287,-75.6,0.595,0.595);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#313131","#4B4B4B"],[0,1],-8.4,-21,1.1,12).s().p("Ai4BeQAPh+ADgTQAViiAdgZQgNECASDDQgsAPgxAJQAJg1ALhcgAhMhHQgIh7AHgNQAOABAMgIQAKgFAFgKQATB6AXBOQAcBTAsAvQg0Avg5AgQgjhlgKiWgAA1g7QgghIgGhrQAJAHAcBDQAcBDAfAWQAkAZA6gUQgfA8gmAvQgzgagghGg");
	this.shape_1.setTransform(-281,-39.5,0.923,0.923);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#323232").s().p("AlcE+QAjjXAKgzQAmjGBQhKQAeAJARAFQAZAGAYAAQAAAQAFAYQALAAATgKQAZgNAAgQIANgBQAAASAWANQASAJANAAQAFgbAAgYIAegJQAjAhAVAlQALAUAXA3QAmBZBFAVQA/ATA/gsQhxEPjPCTQjGCPkPAOQAOhDAgjIgAgxkCQgQgOgTgFQgGAbAAAcQgogBgrgPIg8iFQgfhLgHgzQAkgGBNAVQBRAWAVgCQAWACBPgWQBMgVAkAGQgHAzgfBLIg8CFIgRAFQAAgVgFgXQgTAFgRAOQgRARAAATIgNABQAAgUgUgRgAh+oMQgjgVgZgbIAhgMQBhBXBfhXIAhAMQgZAbgiAVQgkAVghAGQghgGglgVg");
	this.shape_2.setTransform(-283.6,-51.5,0.595,0.595);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#CC9933").s().p("AlcE/QAjjXAKg0QAmjGBQhKQAeAKARAEQAZAGAYAAQAAARAFAYQALAAATgLQAZgMAAgRIANgBQAAATAWAMQASAKANAAQAFgbAAgYIAegJQAjAgAVAmQALATAXA4QAmBYBFAUQA/ATA/grQhxEPjPCUQjGCOkPAOQAOhDAgjHgAgxkBQgQgOgTgFQgGAbAAAbQgpAAgqgQIg8iFQgfhLgHgzQAkgFBNAUQBRAWAVgCQAWACBPgWQBMgUAkAFQgHAzgfBLIg8CGIgRAFQAAgVgFgXQgTAEgRAOQgRARAAATIgNABQAAgUgUgQgAh+oMQgjgVgZgaIAhgNQBhBYBfhYIAhANQgZAagiAVQgjAWgiAGQghgGglgWg");
	this.shape_3.setTransform(-283.6,-51.8,0.595,0.595);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFCC").s().p("AlcE/QAjjYAKgzQAmjGBQhJQA5ASAnABQAAARAFAXQAKABAUgLQAZgNAAgQIANgBQAAASAWANQASAKANgBQAFgaAAgYIAegJQAjAgAVAmQALATAXA4QAmBYBFAUQA/AUA/gsQhxEPjPCTQjHCQkOANQAOhDAgjHgAgxkBQgQgOgTgFQgGAbAAAbQgpgBgqgPIg8iFQgfhLgHgzQAkgFBNAUQBRAWAVgCQAVACBQgWQBMgUAkAFQgHAygfBMIg8CGIgRAEQAAgUgFgXQgTAEgRAOQgRAQAAAUIgNABQAAgUgUgQgAh+oMQgjgVgZgaIAhgNQBhBYBfhYIAhANQgZAagiAVQgjAWgiAGQghgGglgWg");
	this.shape_4.setTransform(-283.6,-50.8,0.595,0.595);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-307.2,-86.6,47.1,70.7);
p.frameBounds = [rect];


(lib.preloader_2_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgNIkQgPgPgHgTIAAAAQgLgcAGgpIAHgdIAShPIABgBIABgFIgTAJIAAAAQgbALgaABIgDAAIgYAAQgPgCgSgEIgogRQgMgJgIgNIgEgHQgGgLgEgOQgcAkgjAYIgPAKQgSASgWAOQg0AkgyAEQhhAGhCg6QhHg+AAh2QABg7AyjWQA9j/AGgoQAHgvgFgWQgGgXgYgQIA2grQAkgcApgJQApgKAxAGQBIAHAKA9QAGAogXBmQgMAyg2DOQgxDAgBA+QAAAmAPASQAOARAZAAQAPAAATgJQApgrAVgqQAfhBAoiUQAmiQALhUQgDgeAEgXQAGgsAigOQAKgEAWgEQAXgDAPABIAAAAQAXgCAgAEQBCAJAZAXQAhAfgWA9QgQAqgPAsIAfgYQA/gTAqgCQBEgDAiAkQASATAEAbQADAVgGAcQAxgtAugPQA4gTA/AWQA3ATAeA9QAYAyAAA9QgBBTgjBSQgjBSg7A4IgBABQgjAgglATIg8ArIgLAEQgYAIgXAFIhNAGIgrgHIgOgEQgDAPAAALQAAAjAQA2Ig2AqQg5ATgpACIgIAAQg3AAgegfgAFjArQhIBngUA2QANAUAdAJQAXAHASgFQAIgLAIgNIAPgdIAPgrIAFgQQAMgtACgqQADgigHgMIgBgCIgBAAIgCgBQgVAXgbAlgAA6hpQgfB0gNBhQgHAzABATQAAAXAGARIAKghIAdhqIACgGIABgCIAgiEQAIgnABgZQACgqgLgVIgEgGQgOArgMAug");
	this.shape.setTransform(139.2,-6.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AzUG+QgLgFACgVIAGgiIAEgUIA6kQQAqi8AZiWQg7AZgcAQQgwAegQAnQgQAjAMAfIADAHIAGAKQAOAWAeAMQgiALgkgGQgkgGgcgVQhBguARhOQADgPAHgPIAVgnQANgUATgUIASgTIAHgGIAZgUICHhSQAWgLAYgJICCgqIADgBIATgEIASgEIATgEIB+gOIANAAIAJgBIAPAAQAnABAjAEIBiAZIAhAQQAcAPAXAUQANALALAOIAyBcQAMAoACAyQAHCThNCTQhJCPh9BpQiBBqiPAgQg1ALgyAAQhjAAhagsgAnWE4IAUg3QAth8AbhqQAThHAJg8IAFgiIABgMIAAgOIABgOQAAgSgCgKIAAgCIAAgBQgEgOgIgSIgIgPIAYgMIAOgHIANgGIAGgDIABAAQAggPAbgGQAqgLAcAKIACABQAHACAFAEIAQAPQAGAIADAMIABADIABADIABASIAAAOIgBANQBShwBGgGQAagCASAJIAKAHIADACIAGAGIANAjIABAOQgBAzghA3QgUAhgwA6QgIgPgHgJQgMgSgIABQg3AEhBCSIgvBwQgXA8gNAQQgkAxhTAgQgpAPgaAAQgbAAgJgSgADCEOQhfgLgrg+Qgmg4AHhZIAAgKQADgaAGgbQAbh7BchiQBhhmB5gVQBFgMAxAUIAFACIAFADIAMAGIARANQAWAUAJAeIAEAOIABAQIAAACIAAANQgBA7g6A9QguAwhDAjQgRAJg0AUQgsATgYAPQgUAMgDAHQgDAEABAKIABAOQAFAYAZANQAZANAZgEQBjgOBDg1QAogfAhgxQAaA3ASAcQAgAuAkANQAMAEAKAAIAFAAIAHgBQAPgDAKgKIAGgKQAHgNgBgSQAAgVgSgXQgGgIgigiQg8g/gHhBQgBgUABgTQABgRAFgQQAGgVALgTIAFgHIAEgHQAPgVAUgSIAVgQQAagTAhgNIAsgNIAOgDIBpgDIAJACIAHADIAZAMQAPAMAEARIAAAEQADARgKATQgNAdghAVIgTANIgZgZQgRgNgPAAQgTAAgHAIQgIAJAAATIABAFIACAHQADAKALAQIAEAFQAMARAgAmIAPAUIAGALQAnBBgHA9QAKgIAQgJIAdgOQAUA3ANAWQAZAqAkAOIAEABIAAABIATADQAIABAIgCIADgBIAJgFQAUgOAAghQAAgVgSgYQgGgIgigjQg8hCgHhBQgCgVACgTQACgPADgOQAGgXANgVIACgCIAPgWQAMgOAPgMIAXgRQAMgIAOgGIA1gVIAjgHIBpACQAJACAHADQAeAMAKAVIACAEIAAABQAIAVgNAaQgOAbggAVIgSAMIgagbQgRgOgPgBQgSgBgIAIQgHAIAAAUQAAAIALAUIAdAqIACACIAGAIIACADIAFAHIAvBKQAHASAFASIACAKQANBDglBCQgvBUheAfQg6ATg1gFQg8gFgughQgZgUgSgaQgSgbgFgdQgeA0g3AkQg1Ajg9AJQg+AKg0gTQg4gVgggyQgtAvhZAdQhHAYhCAAQgTAAgTgCgAFLjfQgpAkgdBbIAmgVQAXgOANgMQAKgKAJgOIAKgRIAFgMIABgDIABgEQADgMgCgJQgCgMgLAAQgMAAgQANg");
	this.shape_1.setTransform(-65.9,-5.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AuhGtQgnAAgVgLQgZgLAGgYQAkiXARiRQAViugQh7QgQh5gtgWQA0goBdAAQApAAAdALQAgAKAIATQAeBGgBCrQgBCYgXBmQAphFAshcQA0huAOg4QADgMgFgMQgEgMgJgBQA2gaA9gJQBKgKASAdQASAdADCUQABBBgBCEQAnhUAbhkQARhEAXh6QAIgqAAgJQAAgXgPgbQgUgkgigOQAngRAsgJQAzgLAlAFQA7AHAIAxQAEASgEAeIgFA1QgDAqgZBbQgaBbgkBhQhZDyg8AtQgbAVhXATQhbATABgbQAKh5AFhGQAIh/gLhRQg3CdhWCHQgfAzgmAiQgVAUglAbQgOAMgkAIQghAIgiAAIgEAAgAKQGjQgogJgjgTQgkgUgcgcQg1A+heADQgjABgigIQgegHgRgMQgtgfgVg2QgVg2AKg8QAHgrATg+QAVhEAIglQAEgUAAgIQAAgLgIgGQgVAMgsA8QgSAYg4BUQgcArgiA/IgrBWQgbA3h0AQQgsAFgegEQgegFAJgMQBIhiBJjpQBGjaAHiDQABgTgEgPIgOghQA4gbApgHQA8gJAkAeQASAQgCAiQgBANgNA+QgKA0gOA2QgOA1gKAbQBAg+BGghQBCgeA3ACQA2ADAYAlQAbAogRBHQgLAtglBqQggBkgCA+QgDA8AmAOQAjAMA5gfQg7hfAeiHQAdh/BZhUQBMhFBhgCQBcgBBHA6QhMAHg2AqQgwAmglBGQgdA5gQBFQgMA2ABApQADBCAqABQAtABApheQAchBAOhHQAHgogGgPQgIgQgjgBQAQgaAdgXQAggaAggJQBSgaAgBYQAbBIgMBYQgMBXgtBIQgwBNhJAjQg1Aag7AAQgfAAgggHg");
	this.shape_2.setTransform(8,64.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205.8,-63.9,412.4,171.1);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FC7FA6").s().rr(-155,-20,310,40,20);
	this.shape.setTransform(150,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-5,-5,310,40);
p.frameBounds = [rect];


(lib.preloader_1_tween = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AuvEhQBujGAAjDIAAgOQgKjtigh1QiNhmj4gEIgZAAQieACivApQiqAoiSBEQh/A8hkBOQBuhhCdhKQCShECrgpQCugpCfgBIAZAAQD4ADCNBmQCfB1ALDuIAAANQAADQh7DRQhvC8i1CSQCmiRBiizgAooH6QANgQARgiIAYg2QAyhyAag5QAohUAggzQA1hTA2gjQgpAngoBGQgYApghBGQgbA4gxBzIgZA1QgQAjgNAPQgSAWghAXgAFZHgQg6ghgMg6QgJguAWgLQAVgLAHAhQALA7A7AhQA3AgA9gJQCwgaB6hcQiFB6jOAeQgNACgOAAQguAAgrgZgAbRHUQhUg1gphlQgKgRAWgOQAVgPALAWQAcBCAgAoQApAzA5AXQAeALAdAAQAeABAYgMIABAAQguAdgvAAQgxAAgxgfgAP7HNQhYgxguhVQgMgYASgVQASgWAMAYQAjBBAlAoQAuAyA1ATQBAAVAwgYQgpAigxAAQgsAAgzgcgEAizAD1QgGgqgRgoQgQgogxhCIg6hLQgkgygNggQgWg0AJgwQAJg0AsgQQgPAZAAAmQABAkAPAkQANAgAkAxQAUAcAmAvQAxBDAQAnQARAnAGArQgKA8gkA3QgiAyg2AnQBPhMAOhegAW3FMQAYghAMgtQAMgxgag5QgQgjgug/IhFhUQgtg5gLghQgSg3AJgrQAKgyArgRQgPAZgBAkQAAAiAMAkQALAiAtA4IBGBUQApA4ARApQAYA3gHA0QgJBIgjApQggAkhEAcQAsgeAYgjgAFehBQAghpBXg/QgxA9gZA+QgnBjALBzIBAgnIAygdQAdgSATgNIgFAGQgZAXgoAYIhFApIhAAnQABiDAXhIgEgkkAAqIACgLQgJgzAYg2QAag3A/gtQgfAfgRAkQgZA1AJA1QgEAdAEAcQgUgEgWgKgAlwiOQAEgwgFgYQgKgrgwgIQgigHgxAMQghAIgnAQQgcANgEgNQBVgrA7gOQAxgMAjAFQAvAJAKArQAFAYgEAwIgLB8IgrA3gANVjAQAChohlgmQhQgfhtATQiLAYh/BiQCPiACkgcQBsgTBRAfQBkAlgBBpQAAAmgVAJQgGADgEAAQgKAAAAgQgAAljmQgGgEAAgFQAAgmgagQQgVgNgnADQgwAEg1AnQBNhHBBgGQAlgDAWAOQAaAPAAAlQABAsgVAEIgDAAQgGAAgFgEgAe7laQA8gaBDgLQB8gQBCAZQAWAKAOAMQAVAWgYAQQgYAPgNgSQgNgOgXgJQhFgbh5ATQhxAQhUA7QAtgsBBgdgATklrQA7gbBBgMQB9gXBCAYQAdAKALAQQANASgYALQgYAMgGgJQgNgPgbgJQhEgZh6AYQhsAThUA8QAugsA+geg");
	this.shape.setTransform(-63.6,-18.2,0.576,0.576);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#FFFF66","#FFCC00"],[0,1],0,-9.7,0,20.3).s().p("Ay/gHIAbiPQg0ASgZAKQhHAagoAaQg4AjgVAqQgRAlAGAmIgCATQgXgJgPgPQgSgQgFgWQANhFBZhJQBDg4BYgpQBggtB4gbQCKgfByAHQCHAJBOA/QBaBIAGCLQADBWgkBdQmUAulaBWQAgiVAdicgAUNCkIgrgsQgagagMgVQgig5Ang+QAxhTB8gUQAxgIAoAGQAnAGAKAQQgIARgQAEQgPAEgQgJQg2ghgrAdQgrAdANA/QAIAlA3BCQA4BEAKAqQhagNhcgLgAldg9QAugXAmgJQA/gPAIAkQADANgHBKIgJBgIBVhyQBShvA9gGQAqgDAAAfQAAAegXAlQgRAZgeAjQgVgVgZACQhHAFhDByQhKAFhiAJQAbiLgNhHgAMNB8QgsgugKgjQgOgyAng4QA3hOB3gWQAvgJAlAFQAmAEAJAOQgKAYgSACQgNABgWgKQg0gZgnAcQgpAeAMA+QAIAlAvA0QA5A+AMAXQhggHh5gGgADrg1QBXhNBlgSQBFgMAvAUQAuATAIAnQAHApgnAtQgsA0heAtIgdAOIgqAAQAmgZANgMQAVgUAQgbQAPgbAEgkQAFgqgRgXQgZgigwAUQg2AWgoBTQgRAggGAeQgEAYAAAkIiSADQAthlBThHg");
	this.shape_1.setTransform(-66.9,-26.3,0.893,0.893);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFBE0E").s().p("EghrALHQAdiRBIlJQBJlIAtkHIAJgnIgxASQiGA0g3A5QgXAXgNAcQgzBtA9BZQhhAAhPhFQhUhJAchSQAjhuB9hqQBtheCahIQCOhDCqgqQC6gtCpgCIAaAAQECADCYBuQCzCAALEEIAAAOQgHDkiKDgQiFDajXCbQjdCfjyAsQhVAQhRAAQirAAibhFgAsUIJQBNjVAxi8QA2jNAFiBQADgygFgWQgGgigcg1IApgVQBjgyA/gQQBHgRAyARQA4ASAOA7QADAOAAAdQABAYgCASQCQjDB7gLQA7gFAiAcQAjAbAEA3QgFBMg5BTQgiAzhRBYQgPgYgLgPQgVgbgOABQhhAHhxDoQgMAYhFCbQgpBegWAbQgzA/h2AyQhbAmg7AAQgSAAgPgDgAChF2QhshFgNiOQAEg1ANg6QAvjVCgiqQCoizDSgkQCFgXBbAtQBoAyAJB7QgIBbhkBcQhPBJhxA2QhvAzhuA9QgnAWgPArQgNAmAJAvQAIAqAtAYQAqAWAsgHQCrgZB1hbQBHg3A5hYQAtBjAgAwQA2BRA/AWQAhALAbgFQAagFARgTQAggmgIhFQgGhBghgqQgPgVgkgjQgnglgQgTQhAhNgLheQgEgjATg1QARgtAYgjQAwhEBRgwQBOgtBdgSQCHgYBNAbQBEAXAIA3QgFAegYAdQgYAfgnAXIghAUIgsgnQgdgVgbAAQgzAAgLApQgIAeAQAvQAPAtBpB4QBeCDgNCCQASgQAcgQIAxgYQAkBhAWAmQArBJA/AYQAmAPAegIQAdgJAPgbQAUgmgCg8QgBg8gWgjQgLgRhShTQhGhHgXhCQgLgfgDgfQgDgdAOgtQAMgoASgeQAuhMBWgyQBSgwBlgPQCGgSBNAeQBDAaAJA3QgFAdgYAdQgYAdgnAWIggATQgkgjgJgHQgcgWgbgCQg2gCgJArQgIAhATAtQALAdBGBdQBHBfAUAvQAUAuAGAzQgNBnhSBVQhQBThzAjQhkAehdgHQhngIhQg2QgtgfgfgpQgggsgIgvQg1BVhgA5QhbA3hqAPQhsAQhbgfQhighg3hRQhEBCiEAuQiIAviFABIgIAAQiQAAhbg7gAJcl1QgaAJgdAfQgiAlgdA6QgaA3gGAhQgBAJAAAvIBBgmQAngYAWgVQATgSAQgXQASgbAIgZQANgogCggQgDgjgZAAQgIAAgLAEg");
	this.shape_2.setTransform(-66.1,-9.6,0.576,0.576);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#E68525","#FFCC00"],[0,1],0,14.2,0,31.2).s().p("A1sH1QgNgGACgYIAHglQAUhjAyjmQAvjTAdipQhDAcgfATQg3AigSArQgRAnANAkQAPAmAsASQgmANgogHQgogHgggXQhJg0AThXQAQhMBThLQBJhBBrgyQBvg0CDgbQCUgeB6ANQCNAPBRBHQBdBSAGCXQAHClhVCmQhSCgiNB1QiRB4ihAjQg6ANg5AAQhvAAhlgxgAoRFfQBCivAmiSQAWhQAKhDQAQhqgTglIgOgbIBAggQAlgRAegHQA1gNAiAQQAnASAAA1IgCAeQBdh+BPgHQApgDAXAVQAWAVAAApQgBA5glA+QgWAlg2BBQgKgRgHgKQgOgUgJABQg+AFhJCjIg0B/QgbBCgOATQgpA3hdAjQguASgcAAQgfAAgLgUgADZEvQhqgMgxhGQg5hTAhiWQAeiKBohuQBsh0CIgXQBagQA8AhQBFAlgCBYQgBBDhBBEQg0A2hLAnQgUALg6AXQgxAVgbARQgWANgEAIQgFAIAEAXQAFAbAdAPQAbAPAdgFQBvgQBLg7QAtgjAlg3QAdA+AVAfQAjA0ApAOQAjAMAXgQQAWgQAAglQAAgXgUgaQgHgJgmgmQhEhIgHhJQgKhjBHhIQBAhCBogUQBNgNAwAMQAqAKAOAcQAMAagPAfQgPAgglAYIgVAOIgcgcQgTgOgRgBQgVAAgJAKQgIAKAAAVQAAATAXAeQAOASAkArQBFBagJBXQALgKASgKIAggPQAXA+AOAYQAcAwAoAPQAjAOAXgQQAWgQAAgkQAAgYgUgbQgGgJgngoQhDhKgIhJQgKhkBIhGQBAg/BogQQBMgKAwAOQArAMAOAdQAMAagPAgQgQAfgkAXIgVANQgXgZgGgEQgSgQgRgBQgVgBgJAJQgIAJAAAVQABATAuA+QA3BJANAfQAsBmg4BjQg0BehqAjQhAAVg8gFQhDgFg0gmQgdgWgTgdQgVgfgFghQgiA7g+ApQg7AmhEALQhGALg7gVQg/gYgjg4QgzA0hkAiQhQAbhJAAQgWAAgWgDgAFzj6QguAnggBnIArgYQAZgPAOgOQATgSANgYQAOgcgDgVQgDgNgNAAQgNAAgSAPg");
	this.shape_3.setTransform(-65.9,-5.2,0.893,0.893);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.lf(["#82FFAC","#FFFFFF"],[0,1],-11.4,35.7,8.1,-35.8).s().p("ABXH+QAAgZAThPIAkiQQApiSAVhOQAliLAEhBQAFg+gjgYQA8gSApACQA7ACAnAqQgggYgwgDQgpgDgqAMQAgAoguDFQgPA+gaBaIggByQgSA+gXBiQgRBLgBATQgEA6AgAjQgvgiABhAgApsC9QAAhDA6jwQBDkeAHguQAHgugDgVQgFghgfgVQAtghBFgDQBLgCAjApQglgYg5ABQg5AAglAXQAXAfgFBEQgFA6hDEXQhAEJAABHQgBBBAUAsQATArAqAjQhig1AAiVgAGxE4QglgBgPgSQAQAKAfgEQAYgEAVgLQBIglAlhyQAkhygbhhQAXAcAEAjQALBegjBbQglBfhCAiQgYANgfAAIgDAAgAl/EYQAuAXBShGQBFg8Abg1QAjhIAridQApiYALhdQACgKgHgdQgGgYAHgKQAIgNAcgFQAdgEAlAEQBZAKAWAnQgZgZhOgMQhRgNgLAfQgDAKAEAeIADAkQgMBdgpCZQgrCcgjBIQgKAVgbAfQgeAjghAaQg5AtgqAAQgXAAgTgNg");
	this.shape_4.setTransform(136.1,-8.5,0.893,0.893);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#82FFAC","#FFFFFF"],[0,1],-62.3,9.2,-55.1,36.1).s().p("AicAmQA/hOBTgZQBigfBMBOQhWhDhmArQhXAkg0BRg");
	this.shape_5.setTransform(186.9,-18.6,0.893,0.893);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.lf(["#19FE68","#FFFFCC"],[0,1],-5,23.6,14.5,-35.4).s().p("AHcFhQAXhAAFhAQAFg9gPgWIgFgJIgLgDQgggHg3A7QgsAvgzBSQhegThmgRQAfhvAKgzQAVhvgVgrQB7gfAsAwQAWAXgFAxQgDAdgOA9IA7g4QAigeAbgPQBHgnBRAZQA1ASAbA7QAYAzAAA9QAABggqBbQhOgYhYgWgAjZDmQAghfAdh9QAdh0AIhGQgFgkAIgOQAOgXBRALQA/AIAUASQAbAYgUA1QhIDDglDBQhWgMhbgLgAqrDEIA6jyQAiiRAKg7QAGgqgBgYQgDghgRgXQAtgYBAgBQBFgCAVAfQARAZgIA+QgDAbgOA+QgPBBgkCDQgjCCgPBHQhTgGhegDg");
	this.shape_6.setTransform(145.3,-27.5,0.893,0.893);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.lf(["#19FE68","#FFFFCC"],[0,1],-8.3,21.2,-21.7,67.7).s().p("AAOJOQgigjAEg7QABgTAQhMIANg1QgkASggAEQgiAEgsgKQgugKgVghQgTgcgFgyQguBnhOA2Qg7Apg4ADQhuAHhJhAQhQhHAAiEQABhCA5jxQBDkdAHgvQAJg0gHgZQgGgZgbgTQAogeAvgLQAtgMA3AHQBRAJALBEQAHAsgaBzQgNA4g9DnQg3DZgBBFQAAAqARAVQAPATAcAAQAmAAA5g2QAygyAYgyQAkhIAsinQArihAMheQgGgoALgVQAWgnBkAOQBJAKAcAaQAlAigaBFQgpBsghB8QgjCDgNBtQgIA5ABAVQADBDAnAXIAFgTIBCjtQArifAEhGQAEg/gigXQBHgVAvgCQBNgEAmApQAUAVAFAfQADAXgHAgQA3gzAzgRQA/gVBHAZQA+AVAhBEQAbA4AABDQAABfgoBcQgnBdhEA/QhIBDhWAQQhfAShigwQgPBAAAAfQgBAoASA8QhBAVgsACIgKAAQg+AAgjgkgAFxBJQhSBzgWA9QAPAWAgAKQAhAKAYgMQBHglAkiFQAOgzADgtQACgqgIgNIgEgBQgeAAhUB0g");
	this.shape_7.setTransform(142.4,-8,0.893,0.893);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.lf(["#004E40","#00DC72"],[0,1],0.1,-3.6,-0.9,8.4).s().p("AgqAwQABgIAQhAIAMg1IA7gwIgZBoQgNBCAPAkIg8AtQgMgfAHgvg");
	this.shape_8.setTransform(139.5,34.4,0.893,0.893);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.lf(["#004E40","#00DC72"],[0,1],2.6,-13.6,-6.4,19.4).s().p("AhAEIQgLgPgBgJIAih4QAVhLAMgwQAShRAEgkQAJhJgWgeQALggACgDIAhgbQAnAagKBZQgFApgaBnIhUE4QgMgHgMgPg");
	this.shape_9.setTransform(148.1,-5.5,0.893,0.893);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.lf(["#004E40","#00DC72"],[0,1],1.5,-8.2,-1.5,14.3).s().p("AgBABQAQhbgPgYIgBgBQArg0ASAFQAEAFACAMQAIA+gfBfQgkByg/AhIgLAFQAug8AUhng");
	this.shape_10.setTransform(180.5,2.7,0.893,0.893);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.lf(["#004E40","#00AA61"],[0,1],-2.9,5.1,6,-3.8).s().p("AkaBTQAEgdARhIQCYBJCSgcQCHgZBvhoQhhB0iaA3QhbAihaAAQhEAAhBgUg");
	this.shape_11.setTransform(177.6,29.4,0.576,0.576);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.lf(["#004E40","#00DC72"],[0,1],-4.1,0.4,7.4,6.9).s().p("AgiBQQgjgIgUgVQgTgTgJgfQAfgkAWg0QAEAjAKAYQAMAcAYAPQAXARAqAFQAmAFAdgGIgbAlQgeANgdABIgJABQgYAAghgIg");
	this.shape_12.setTransform(128.2,21.6,0.893,0.893);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.lf(["#00AA61","#00C148"],[0,1],-7,-33.5,7.5,29.7).s().p("AAWOgQg1g3AFhcQACgfAah1IAThSQg5AdgwAGQg1AHhFgQQhHgQgig0QgcgqgIhOQhHCfh6BUQhaA/hXAFQiqALhyhkQh9htABjNQABhnBYl2QBom7AMhHQANhSgKgmQgKgogqgcIBehKQDShGBOB7QBFBrgwDQQgTBXhgFnQhVFRgBBrQAABBAbAhQAXAdArAAQA8ABBXhVQBOhNAmhOQA2hwBGkEQBCj6ASiSQgEg1AGgoQALhMA7gZQAQgHAngGQApgGAZABIAFBPQBxAQAsAoQA5A1goBrQhACpgzDAQg2DMgVCoQgMBXABAiQAFBpA9AjIAIgeQBBjoAkiHQBEj5AHhrQAGhig2gkIBfhKIBJAnQCDgLA/BDQAgAiAGAvQAEAjgJAzQBVhPBQgbQBhggBuAmQBgAhAzBpQAqBYAABoQgBChgUBVQgcB5hSBZQhvCGiwAyQi/A3ijhRQgSBKgEAkQgGAwAIAwIB2AXIhfBKQhkAghFADIgQABQhfAAg3g3gAI8B9Qh+CygiBeQAXAkAyAPQAyAPAlgSQBvg5A4jPQAVhOAEhIQAEhCgNgUIgFAAQgwAAiCC0g");
	this.shape_13.setTransform(136.6,-4.6,0.576,0.576);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("A7AKSIAGgXQAdAcBygIQBxgJAmgfQBlhSAOgOQAxgvAyhPQBhibBDibQAvhpBJjXQAfDtgCCEQgBh5gcjNQhJDUgvBrQhDCchhCbQgyBOgxAvQgQAQhjBQQgtAmiEADIgVABQhvAAAJgpgAR7KqQhPgRg7glQg0ggg7g+Qg5BCg0AcQg8AghWADQguABgxgJQg7gLgegVQhCgtghhNQgfhJAFhTQAEBIAfA8QAhBAA5AoQAeAVA7ALQAxAJAugCQBDgCAxgTQAvgSAqgmIAgggQgXgqgKgWQgqhfAEh3QAFB+A6BdQAWAlAEADQACAEAjAgQAvAsAvAZQAzAcBDAOQD5A2Cri5QBKhQArhuQAqhsADhxQAEB1gmBzQgnB2hLBXQhQBehpAnQhGAahMAAQgyAAg1gLgAukJ4IADgqQAmAJB1geQBzgdAhgZQBQg9B9k5QBukSA9j2QAiiIAEh4QAHBGgYCFQgkDQiCFTQiNF2haBEQgiAZh0AeQhZAXgrAAQgPAAgJgDgAmVJYQAPgXAKgRQBVAFBfggQBqgkAcg4QBBiBBeiZQB5jBBdhmQApgtAqgEQAvgFABA6QgDgPgQgRQgIgIgQACQgOABgKAIQhfBMiSDsQhjChhZC0QgeA7h8AhQhNAUhAAAQgbAAgZgEgAKJBbQBGjPARhDQAHgeADgdQAEAsgOA5QgPA+hAC7Qg6C4gFBmQgGhnA9jIgA09C1QARhMAMh2QAJheADhfQgBBogJBqQgMCFgTBTIgbB7IgPAagARaB2QAehuAmhIQAzhjA+g/QBEhFBWggQAbAKAcAPQhsAahRBKQhKBDg7BxQghA/gcBhQgjBzgEBZQgEhbAkiFgAColGQAbhZAdiMIALgyQAIgjADgYQAEAcgKAzQgFAcgLAsQgaB+gWBOQgVBKgmBpIgYAXQA2iTAVhIgA5amEQgWiug9hEIAXgKQArBIARCKQALBZABBgQgDhKgJhFgAnQpVQgZg4gpgjIAfgKQAUAbAPAfQAWAygGAxQgDgbgNgdgAgvqtIAOgGQAJAdgDAlIAAAHQgDgcgRgng");
	this.shape_14.setTransform(7.8,65.3,0.576,0.576);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.lf(["#FF7FE5","#FFCBFF"],[0,1],0.8,-23.8,-0.7,25.7).s().p("AOZEAIAEgSQAIgqgFgWQgGgcgbgKQAzg3A1gKQBAgMAbBJQAbBLgLBcQhVgWhkgVgAwehMQgPhwgngsQA3gbBSABQBTACANAeQAbA/AECMQADB3gOB8QhiANhpASQAVi+gRiJgAIcDEQASg0AdgtQAdguAkghQBCg7BVgMQBVgMBLArQhFAQg1AuQgvArgmBJQgNAZgOAnQhWgOhngMgAqWgoQAFgUgHgTQAsgSA0gIQBHgMAOAXQAWAjAADuIiBAKQgEg8gLhSQgfBZgXA8IhsANQBRibAYhegAEICsIAJglQAGgjgDgMQgDgOgVgTQgqAXhABZQh+gFh4ACQAghqAUhfQAVhiAEhCQABgVgDgPQgDgMgIgSQB7g4A2AuQAQANgGArQgDAYgKAoQgTBbgRA5QgOAtgiBfIA/g+QA9g7BHgiQBFgjA4gCQA6gCAaAiQAcAlgSBJQgHAegZBKQhggJhMgEgAlOA0QALgxAThlIAKg4QACgcgNgdQgQgkgagXQAlgNAkgFQAqgHAeAFQA2AHAFAsQADARgEAeIgFA4QgDAngXBVQgWBRgiBiQhMACg7AEQARg2APhDg");
	this.shape_15.setTransform(8.8,50,0.893,0.893);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FF7FE5").s().p("A7AKkQBCkOAdj7QAjkwgcjdQgXivg9hDQBWgrB/ADQCBADAUAvQA0B5gEEoQgEEEglCmIgrDAQCIjnBIiKQB7jrAjiQQAHgfgLgeQBGgbBQgNQBugSAWAjQAeAxADE8QABBkgFE+QByj1AuiTQAmh9AykPIAQhYQADgqgVguQgYg3gpgkQA6gUA4gIQBAgKAwAGQBSALAJBFQAEAagFAvIgJBXQgFBFgsCdQgrCbg+CmQiYGhhiBKQghAZh1AeQh3AegkgKQAFhzALh/QALiAACglQAIiagjkKQhKDVguBrQhDCbhiCbQgxBPgxAvQgQAPhkBRQgtAliDAEIgVAAQhwAAAKgogAR7K7QhQgRg7gkQgzggg8g/Qg4BCg1AdQg7AfhWADQguACgxgJQg7gLgfgVQhKgzgghZQgehUAPhcQAMhDAih1QAmiAALg2QALg1gFgUQgFgVghgdQheA0ifD8QhrCqhiDHQgfA8h8AgQhvAdhSgNQB9i5B7mJQB1l2AOjmQACgfgGgYQgEgTgNgcQDBhXBUBIQAYAUgJBDQgFAlgQA/QgdCMgaBZQgWBIg1CTIBhhfQBghcBug4QBrg2BXgDQBagDAoA1QArA7gcBzQgJAmgsCCQgsCFgTBNQhAEDBeA+QAxAgBJgSQArgLBLgnIgSgcQhiifA1jiQAxjUCRiGQBnheCDgSQCFgTB0BCQhsAahRBJQhKBDg6ByQgcA0gbBUQgfBigKBTQgcDgCEAEQBgACBOiqQA1h0AbiMQAMhBgHgiQgJgpgqgQQBPhVBRgPQBkgTApByQAsB2gTCSQgTCQhKB3QhPB/h2A6QhWAqhiAAQgyAAg1gLg");
	this.shape_16.setTransform(7.9,64.3,0.576,0.576);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FF63DD").s().p("A5SLrQhEAAglgSQgrgVAKgoQBAkHAdj9QAjkwgbjXQgbjThQgmQBbhGCiABQBIABAzARQA3ATAOAhQA0B6gCEoQgCELgoCyQBHh4BOijQBai+AYhiQAFgVgHgUQgIgVgQgDQBfgtBqgPQB/gTAgAzQAfAzAGECQADBxgEDoQBFiTAviwQAeh2AojUQANhKABgPQAAgogbgwQgjg9g7gYQBEgfBNgQQBZgTBBAJQBmANAOBVQAGAfgFA0IgJBcQgFBJgtCfQgtCfg+CpQicGmhnBOQgxAliWAhQifAiADgvQAQjTAIh6QAOjegTiPQhfETiWDsQg3BYhBA8QglAig/AwQgaAVg+AOQg7ANg8AAIgEAAgAR2LZQhFgPg+ghQg+gigwgyQhdBsiiAGQg+ACg8gPQg0gMgdgUQhPg3glheQgjheARhoQAMhKAhhsQAkh3AOhBQAHgkAAgOQgBgTgMgKQglAUhMBqQggAqhhCSQgyBMg6BtIhNCWQgwBgjJAbQhNAKgzgIQg1gIAQgVQB8iqCAmWQB5l/AOjjQACghgIgZQgEgMgVguQBjgwBHgLQBqgRA+A1QAgAbgEA9QgBAVgWBsQgTBbgYBdQgZBegRAuQBvhrB6g5QB0g2BeAFQBgAFAqBBQAtBFgdB7QgUBPhAC5Qg3CvgDBsQgGBpBCAXQA9AVBkg1QhnimA1jrQAyjgCaiQQCGh5CngDQCggDB9BnQiFALhfBKQhTBChBB7QgyBigbB6QgWBeADBGQAEBzBKACQBPACBHikQAxhxAXh7QAOhHgMgaQgNgeg9gBQAcgsAygpQA4gsA3gSQCPgtA4CaQAuB+gUCaQgVCYhPB9QhTCGh+A9QhcAshnAAQg2AAg5gMg");
	this.shape_17.setTransform(7.8,64.3,0.576,0.576);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-206.2,-63.9,413.5,171.4);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.wardrobe_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_2_img();
	this.instance.setTransform(-230,-270);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-270,460,540);
p.frameBounds = [rect];


(lib.wardrobe_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_1_img();
	this.instance.setTransform(-170,-210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-210,340,420);
p.frameBounds = [rect];


(lib.title_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.title_2_img();
	this.instance.setTransform(-190,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-140,380,280);
p.frameBounds = [rect];


(lib.title_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.title_1_img();
	this.instance.setTransform(-190,-140);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-140,380,280);
p.frameBounds = [rect];


(lib.table_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.table_img();
	this.instance.setTransform(-600,-46.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-600,-46.5,1200,93);
p.frameBounds = [rect];


(lib.stockings_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_socks1();
	this.instance.setTransform(-73.5,-66.3,0.551,0.551);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqoLWIhsiQICt0OIThgNICbU3IhmB0g");
	this.shape.setTransform(-0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.3,-72.2,157.9,145.4);
p.frameBounds = [rect];


(lib.stockings_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_socks1();
	this.instance.setTransform(-53.6,-71.4,0.523,0.523);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao7LcIAA23IR3AAIAAW3g");
	this.shape.setTransform(0.9,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.4,-73.5,114.5,146.5);
p.frameBounds = [rect];


(lib.stockings_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_socks01();
	this.instance.setTransform(-55,-47.6,0.585,0.585);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao9ISIAAwjIR7AAIAAQjg");
	this.shape.setTransform(0,-0.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.5,-53.4,115,106);
p.frameBounds = [rect];


(lib.shoes_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_sh7();
	this.instance.setTransform(-55.5,-17.6,0.587,0.587);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap8E6IAAp0IT5AAIAAJ0g");
	this.shape.setTransform(-0.3,-1.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64,-33.4,127.5,63);
p.frameBounds = [rect];


(lib.shoes_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_sh6cl();
	this.instance.setTransform(-54,-29.5,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap1GSIAAsjITrAAIAAMjg");
	this.shape.setTransform(0,-1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-41.2,126,80.5);
p.frameBounds = [rect];


(lib.shoes_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_sh6();
	this.instance.setTransform(-54.6,-17.9,0.587,0.587);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap3ESIAAokITvAAIAAIkg");
	this.shape.setTransform(-0.3,-3.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-30.7,126.5,55);
p.frameBounds = [rect];


(lib.shoes_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_sh6();
	this.instance.setTransform(-50.6,-18,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao7ELIAAoVIR3AAIAAIVg");
	this.shape.setTransform(-0.3,-2.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.6,-29,114.5,53.5);
p.frameBounds = [rect];


(lib.shoes_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_sh5cl();
	this.instance.setTransform(-52.3,-23.8,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApoE1IAApqITRAAIAAJqg");
	this.shape.setTransform(-0.3,-0.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-31.6,123.5,62);
p.frameBounds = [rect];


(lib.shoes_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_sh5();
	this.instance.setTransform(-54.9,-17.9,0.587,0.587);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApjFHIAAqNITHAAIAAKNg");
	this.shape.setTransform(0.2,-1.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61,-34.5,122.5,65.5);
p.frameBounds = [rect];


(lib.shoes_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_sh5();
	this.instance.setTransform(-50.2,-17.1,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AopEnIAApNIRTAAIAAJNg");
	this.shape.setTransform(-0.1,-1.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55.5,-31.4,111,59);
p.frameBounds = [rect];


(lib.shoes_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_sh4cl();
	this.instance.setTransform(-50.6,-23.8,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApoE1IAApqITRAAIAAJqg");
	this.shape.setTransform(-0.3,-0.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-31.6,123.5,62);
p.frameBounds = [rect];


(lib.shoes_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_sh4();
	this.instance.setTransform(-56.4,-17.9,0.587,0.587);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap3ESIAAokITvAAIAAIkg");
	this.shape.setTransform(-0.3,-3.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-30.7,126.5,55);
p.frameBounds = [rect];


(lib.shoes_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_sh4();
	this.instance.setTransform(-51.4,-21.7,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AosEuIAApbIRZAAIAAJbg");
	this.shape.setTransform(-0.3,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56,-30.2,111.5,60.5);
p.frameBounds = [rect];


(lib.shoes_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_sh3cl();
	this.instance.setTransform(-50.9,-20.8,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApoE1IAApqITRAAIAAJqg");
	this.shape.setTransform(-0.3,-0.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-31.6,123.5,62);
p.frameBounds = [rect];


(lib.shoes_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_sh3();
	this.instance.setTransform(-54.6,-17.9,0.587,0.587);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApoENIAAoaITRAAIAAIag");
	this.shape.setTransform(-0.3,-0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-27.9,123.5,54);
p.frameBounds = [rect];


(lib.shoes_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_sh3();
	this.instance.setTransform(-50.3,-16,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AokEVIAAopIRJAAIAAIpg");
	this.shape.setTransform(0,-2.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-30.2,110,55.5);
p.frameBounds = [rect];


(lib.shoes_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_sh2cl();
	this.instance.setTransform(-53,-21.1,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApoE1IAApqITRAAIAAJqg");
	this.shape.setTransform(-0.3,-0.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-31.6,123.5,62);
p.frameBounds = [rect];


(lib.shoes_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_sh2();
	this.instance.setTransform(-54.6,-16.4,0.587,0.587);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApFDgIAAnAISLAAIAAHAg");
	this.shape.setTransform(-0.3,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-22.5,116.5,45);
p.frameBounds = [rect];


(lib.shoes_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_sh2();
	this.instance.setTransform(-52.2,-25.7,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApUFgIAAq/ISpAAIAAK/g");
	this.shape.setTransform(0.7,0.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59,-34.5,119.5,70.5);
p.frameBounds = [rect];


(lib.shoes_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_sh1cl();
	this.instance.setTransform(-51.3,-29.5,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap1GSIAAsjITrAAIAAMjg");
	this.shape.setTransform(0,-1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63,-41.2,126,80.5);
p.frameBounds = [rect];


(lib.shoes_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_sh1();
	this.instance.setTransform(-55.5,-22.6,0.587,0.587);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap8E6IAAp0IT5AAIAAJ0g");
	this.shape.setTransform(-0.3,-1.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64,-33.4,127.5,63);
p.frameBounds = [rect];


(lib.shoes_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_sh1();
	this.instance.setTransform(-52,-23.1,0.571,0.571);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao5EnIAApNIRzAAIAAJNg");
	this.shape.setTransform(1,-0.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56,-30.3,114,59);
p.frameBounds = [rect];


(lib.shelf_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shelf_img();
	this.instance.setTransform(-183,-15,0.995,0.995);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-183,-15,368,30.9);
p.frameBounds = [rect];


(lib.shadows_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_shad6();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin6g2();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin6();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_shad5();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin5g2();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin5();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_shad4();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin4g2();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin4();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_shad3();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin3g2();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin3();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_shad2();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin2g2();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin2();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_shad1();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin1g2();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadows_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_eyelin1();
	this.instance.setTransform(-58,-39);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXHBIAAuCISvAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-45,120,90);
p.frameBounds = [rect];


(lib.shadow_decor_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shadow_decor_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFhQiTiTAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCTQiTCTjOAAQjNAAiTiTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.scarf_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_scarf1();
	this.instance.setTransform(-56.5,-103.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApftOICPjyIKugDIE3KkIBLUJImrDag");
	this.shape.setTransform(-2.3,-0.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.1,-110,121.7,218.5);
p.frameBounds = [rect];


(lib.scarf_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_scarf01();
	this.instance.setTransform(-55,-79,0.775,0.775);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApIpjIDUjIIKfgeIDoC0IA2WNIlbBSg");
	this.shape.setTransform(-1.9,1.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.4,-82.5,117.1,168.4);
p.frameBounds = [rect];


(lib.pipe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pipe_img();
	this.instance.setTransform(-182,4.7,0.963,0.965,0,180,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-182,-5,366,9.7);
p.frameBounds = [rect];


(lib.phone_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_hand2();
	this.instance.setTransform(-25,-47.7,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlNIZIAAwxIKbAAIAAQxg");
	this.shape.setTransform(0.6,-0.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-32.9,-54.6,66.9,107.5);
p.frameBounds = [rect];


(lib.phone_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_hand1();
	this.instance.setTransform(-25.9,-49.2,0.551,0.551,3.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlVIPIAAwdIKrAAIAAQdg");
	this.shape.setTransform(-0.2,0.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-34.4,-52.5,68.5,105.5);
p.frameBounds = [rect];


(lib.lips_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_g3_6();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b1g6();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b6();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_g3_5();
	this.instance.setTransform(-43,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b1g5();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b5();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_g3_4();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b1g4();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b4();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_g3_3();
	this.instance.setTransform(-43,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b1g3();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b3();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_g3_2();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b1g2();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b2();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_g3_1();
	this.instance.setTransform(-43,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b1g1();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxJIODAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.lips_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lipst_b1();
	this.instance.setTransform(-43.5,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBIlIAAxKIODAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-56,90,112);
p.frameBounds = [rect];


(lib.indicator_part_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_0_img();
	this.instance.setTransform(-200,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-30,400,60);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_part_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_3_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.indicator_part_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.indicator_part_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.hero3_top8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl3_top8();
	this.instance.setTransform(-82.5,-16.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.5,-62.2,168.6,138.4);
p.frameBounds = [rect];


(lib.hero3_top7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl3_top7();
	this.instance.setTransform(-59.5,-6.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.5,-62.2,122.2,132.7);
p.frameBounds = [rect];


(lib.hero3_top6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl3_top6();
	this.instance.setTransform(-82.5,-16.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.5,-62.2,161.5,127.7);
p.frameBounds = [rect];


(lib.hero3_top5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl3_top5();
	this.instance.setTransform(-96.5,-20.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-62.2,183.6,127.3);
p.frameBounds = [rect];


(lib.hero3_top4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl3_top4();
	this.instance.setTransform(-83.5,-24.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.5,-62.2,157.2,83.3);
p.frameBounds = [rect];


(lib.hero3_top3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl3_top3();
	this.instance.setTransform(-59.5,-6.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.5,-62.2,117.9,121.3);
p.frameBounds = [rect];


(lib.hero3_top2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl3_top2();
	this.instance.setTransform(-112.5,-23.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.5,-62.2,205.7,146.4);
p.frameBounds = [rect];


(lib.hero3_top1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl3_top1();
	this.instance.setTransform(-83.5,-24.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.5,-62.2,162.2,119.7);
p.frameBounds = [rect];


(lib.hero3_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hf
	this.instance = new lib.girl3_hf4();
	this.instance.setTransform(-667.7,-53.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// lash
	this.instance_1 = new lib.girl3_lash0();
	this.instance_1.setTransform(-558.1,130.2,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// lips
	this.instance_2 = new lib.girl3_lips4();
	this.instance_2.setTransform(-426.5,228.9,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// shadows
	this.instance_3 = new lib.girl3_shad1();
	this.instance_3.setTransform(-550,139.9,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// eyebrows
	this.instance_4 = new lib.girl3_eyebrows();
	this.instance_4.setTransform(-490.4,138.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// rouge
	this.instance_5 = new lib.girl3_rouge1();
	this.instance_5.setTransform(-574,170.6,0.68,0.68);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// head
	this.instance_6 = new lib.girl3_head();
	this.instance_6.setTransform(-573.5,5);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// scarf
	this.instance_7 = new lib.girl3_scarf1();
	this.instance_7.setTransform(-456.6,281.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// jacket
	this.instance_8 = new lib.girl3_jacket1();
	this.instance_8.setTransform(-566,290.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// top
	this.instance_9 = new lib.girl3_top1();
	this.instance_9.setTransform(-519.6,291.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// bot
	this.instance_10 = new lib.girl3_bot7();
	this.instance_10.setTransform(-524.3,400.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// sh
	this.instance_11 = new lib.girl3_sh1();
	this.instance_11.setTransform(-540.6,592.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// body
	this.instance_12 = new lib.girl3_body();
	this.instance_12.setTransform(-600.9,264.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// jacketb
	this.instance_13 = new lib.girl3_jacketb1();
	this.instance_13.setTransform(-455.9,287.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// hb
	this.instance_14 = new lib.girl3_hb4();
	this.instance_14.setTransform(-589.8,19.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// shadow
	this.instance_15 = new lib.shadow();
	this.instance_15.setTransform(-560.1,599.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-667.7,-53.6,494.7,741.6);
p.frameBounds = [rect];


(lib.hero3_jacket8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl3_jacket8();
	this.instance.setTransform(-95.1,-49.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl3_jacketb8();
	this.instance_2.setTransform(-30.1,-49.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95.1,-86.8,182,138);
p.frameBounds = [rect];


(lib.hero3_jacket7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl3_jacket7();
	this.instance.setTransform(-97.1,-49.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl3_jacketb7();
	this.instance_2.setTransform(-35.1,-51.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.1,-86.8,180.8,176.1);
p.frameBounds = [rect];


(lib.hero3_jacket6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl3_jacket6();
	this.instance.setTransform(-63.1,-58.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl3_jacketb6();
	this.instance_2.setTransform(-28.1,-58.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.1,-86.8,129.8,137.4);
p.frameBounds = [rect];


(lib.hero3_jacket5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl3_jacket5();
	this.instance.setTransform(-129.1,-49.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl3_jacketb5();
	this.instance_2.setTransform(-92.1,-46.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-129.1,-86.8,228.1,254.4);
p.frameBounds = [rect];


(lib.hero3_jacket4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl3_jacket4();
	this.instance.setTransform(-97.1,-49.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl3_jacketb4();
	this.instance_2.setTransform(-44.1,-52.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.1,-86.8,178.9,160.4);
p.frameBounds = [rect];


(lib.hero3_jacket3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl3_jacket3();
	this.instance.setTransform(-98.1,-48.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl3_jacketb3();
	this.instance_2.setTransform(-35.1,-51.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.1,-86.8,184.4,174.1);
p.frameBounds = [rect];


(lib.hero3_jacket2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl3_jacket2();
	this.instance.setTransform(-73.1,-48.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl3_jacketb2();
	this.instance_2.setTransform(-29.1,-52.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.1,-86.8,149.2,146.2);
p.frameBounds = [rect];


(lib.hero3_jacket1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl3_jacket1();
	this.instance.setTransform(-97.1,-49.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl3_jacketb1();
	this.instance_2.setTransform(-29.1,-52.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.1,-86.8,182,134.9);
p.frameBounds = [rect];


(lib.hero3_bottom8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl3_bot8();
	this.instance.setTransform(-74.4,-15.3,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.4,-59.9,162.2,140.8);
p.frameBounds = [rect];


(lib.hero3_bottom7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl3_bot7();
	this.instance.setTransform(-75.5,-12.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.5,-59.9,158,137.4);
p.frameBounds = [rect];


(lib.hero3_bottom6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl3_bot6();
	this.instance.setTransform(-74.4,-15.3,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.4,-59.9,160.2,136.8);
p.frameBounds = [rect];


(lib.hero3_bottom5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl3_bot5();
	this.instance.setTransform(-77.5,-12.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.5,-59.9,156,130.1);
p.frameBounds = [rect];


(lib.hero3_bottom4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl3_bot4();
	this.instance.setTransform(-72.5,-12.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.5,-59.9,146.2,118.9);
p.frameBounds = [rect];


(lib.hero3_bottom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl3_bot3();
	this.instance.setTransform(-70,-20.6,0.566,0.566);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-59.9,149.3,170);
p.frameBounds = [rect];


(lib.hero3_bottom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl3_bot2();
	this.instance.setTransform(-70.5,-12.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.5,-59.9,144.2,126.2);
p.frameBounds = [rect];


(lib.hero3_bottom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl3_bot1();
	this.instance.setTransform(-72.5,-12.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.5,-59.9,144.9,116.3);
p.frameBounds = [rect];


(lib.hero2_top8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl2_top8();
	this.instance.setTransform(-131.5,-53.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-131.5,-62.2,267.9,137.9);
p.frameBounds = [rect];


(lib.hero2_top7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl2_top7();
	this.instance.setTransform(-84.5,-23.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.5,-62.2,163.6,125);
p.frameBounds = [rect];


(lib.hero2_top6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl2_top6();
	this.instance.setTransform(-131.5,-51.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-131.5,-62.2,269.3,129.1);
p.frameBounds = [rect];


(lib.hero2_top5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl2_top5();
	this.instance.setTransform(-131.5,-53.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-131.5,-62.2,267.9,127.9);
p.frameBounds = [rect];


(lib.hero2_top4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl2_top4();
	this.instance.setTransform(-132.5,-53.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-62.2,268.6,137.1);
p.frameBounds = [rect];


(lib.hero2_top3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl2_top3();
	this.instance.setTransform(-64.5,-13.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.5,-62.2,127.2,126.4);
p.frameBounds = [rect];


(lib.hero2_top2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl2_top2();
	this.instance.setTransform(-86.5,-25.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86.5,-62.2,173.6,122.3);
p.frameBounds = [rect];


(lib.hero2_top1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl2_top1();
	this.instance.setTransform(-78.5,-21.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.5,-62.2,150,120.6);
p.frameBounds = [rect];


(lib.hero2_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hf
	this.instance = new lib.girl2_hf2();
	this.instance.setTransform(48.8,-274.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bag
	this.instance_1 = new lib.girl2_bag2();
	this.instance_1.setTransform(50,68.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// lash
	this.instance_2 = new lib.girl2_lash0();
	this.instance_2.setTransform(68.1,-107.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// lips
	this.instance_3 = new lib.girl2_lips4();
	this.instance_3.setTransform(211.6,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// shadows
	this.instance_4 = new lib.girl2_shad3();
	this.instance_4.setTransform(71.2,-112.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// rouge
	this.instance_5 = new lib.girl1_rouge1();
	this.instance_5.setTransform(96.4,-6.4,1.024,1.024);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// eyebrows
	this.instance_6 = new lib.girl2_eyebrows();
	this.instance_6.setTransform(124,-114.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// head
	this.instance_7 = new lib.girl2_head();
	this.instance_7.setTransform(54.1,-244.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// jacket
	this.instance_8 = new lib.girl2_jacket1();
	this.instance_8.setTransform(40.9,28.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// top
	this.instance_9 = new lib.girl2_top1();
	this.instance_9.setTransform(119.7,77.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// bot
	this.instance_10 = new lib.girl2_bot2();
	this.instance_10.setTransform(107.5,178.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// sh
	this.instance_11 = new lib.girl2_sh5();
	this.instance_11.setTransform(138.4,401.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// body
	this.instance_12 = new lib.girl2_body();
	this.instance_12.setTransform(-1,-2.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// jacketb
	this.instance_13 = new lib.girl2_jacketb1();
	this.instance_13.setTransform(143.8,65.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(1));

	// hb
	this.instance_14 = new lib.girl2_hb2();
	this.instance_14.setTransform(52.4,-204.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// shadow
	this.instance_15 = new lib.shadow();
	this.instance_15.setTransform(82.4,382.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1,-274.5,475,745.3);
p.frameBounds = [rect];


(lib.hero2_jacket8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl2_jacket8();
	this.instance.setTransform(-113.1,-76.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl2_jacketb8();
	this.instance_2.setTransform(-30.6,-54.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.1,-86.8,234.7,120.7);
p.frameBounds = [rect];


(lib.hero2_jacket7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl2_jacket7();
	this.instance.setTransform(-113.1,-77,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl2_jacketb7();
	this.instance_2.setTransform(-41.6,-55.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.1,-86.8,232.3,153.6);
p.frameBounds = [rect];


(lib.hero2_jacket6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl2_jacket6();
	this.instance.setTransform(-93.1,-51.9,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl2_jacketb6();
	this.instance_2.setTransform(-26.6,-48.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-93.1,-86.8,183.8,176.3);
p.frameBounds = [rect];


(lib.hero2_jacket5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl2_jacket5();
	this.instance.setTransform(-113.1,-75.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl2_jacketb5();
	this.instance_2.setTransform(-35.6,-51.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.1,-86.8,232.9,130.1);
p.frameBounds = [rect];


(lib.hero2_jacket4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl2_jacket4();
	this.instance.setTransform(-113.1,-76.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl2_jacketb4();
	this.instance_2.setTransform(-34.6,-52.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.1,-86.8,232.3,122.5);
p.frameBounds = [rect];


(lib.hero2_jacket3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl2_jacket3();
	this.instance.setTransform(-115.1,-77,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl2_jacketb3();
	this.instance_2.setTransform(-64.6,-54.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115.1,-86.8,237.2,183.3);
p.frameBounds = [rect];


(lib.hero2_jacket2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl2_jacket2();
	this.instance.setTransform(-113.1,-74.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl2_jacketb2();
	this.instance_2.setTransform(-49.6,-53.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.1,-86.8,231.1,190.6);
p.frameBounds = [rect];


(lib.hero2_jacket1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl2_jacket1();
	this.instance.setTransform(-113.1,-74.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl2_jacketb1();
	this.instance_2.setTransform(-50.6,-51.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.1,-86.8,231.1,129.9);
p.frameBounds = [rect];


(lib.hero2_bottom8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl2_bot8();
	this.instance.setTransform(-73.5,-18.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.5,-59.9,156.7,164.9);
p.frameBounds = [rect];


(lib.hero2_bottom7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl2_bot7();
	this.instance.setTransform(-63.5,-27.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-59.9,137.6,189.5);
p.frameBounds = [rect];


(lib.hero2_bottom6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl2_bot6();
	this.instance.setTransform(-68.5,-14.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.5,-59.9,150.1,118.9);
p.frameBounds = [rect];


(lib.hero2_bottom5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl2_bot5();
	this.instance.setTransform(-67.5,-12.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-59.9,138.3,122.9);
p.frameBounds = [rect];


(lib.hero2_bottom4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl2_bot4();
	this.instance.setTransform(-65.5,-13.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.5,-59.9,138.9,121.2);
p.frameBounds = [rect];


(lib.hero2_bottom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl2_bot3();
	this.instance.setTransform(-68.5,-14.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.5,-59.9,148.1,117.6);
p.frameBounds = [rect];


(lib.hero2_bottom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl2_bot2();
	this.instance.setTransform(-72.5,-12.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.5,-59.9,156,138);
p.frameBounds = [rect];


(lib.hero2_bottom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl2_bot1();
	this.instance.setTransform(-63.5,-13.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-59.9,135.6,123.9);
p.frameBounds = [rect];


(lib.hero1_top8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl1_top8();
	this.instance.setTransform(-115.5,-28.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115.5,-62.2,226.5,139.3);
p.frameBounds = [rect];


(lib.hero1_top7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl1_top7();
	this.instance.setTransform(-116.5,-23.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-116.5,-62.2,230,150);
p.frameBounds = [rect];


(lib.hero1_top6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl1_top6();
	this.instance.setTransform(-56.4,-22.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.4,-62.2,108.9,121.7);
p.frameBounds = [rect];


(lib.hero1_top5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl1_top5();
	this.instance.setTransform(-115.5,-20.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115.5,-62.2,227.9,142.3);
p.frameBounds = [rect];


(lib.hero1_top4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl1_top4();
	this.instance.setTransform(-116.5,-21.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-116.5,-62.2,227.9,142.7);
p.frameBounds = [rect];


(lib.hero1_top3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl1_top3();
	this.instance.setTransform(-88.5,-20.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-88.5,-62.2,182.9,125.1);
p.frameBounds = [rect];


(lib.hero1_top2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl1_top2();
	this.instance.setTransform(-77.5,-20.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.5,-62.2,156.5,149.4);
p.frameBounds = [rect];


(lib.hero1_top1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_top1
	this.instance = new lib.girl1_top1();
	this.instance.setTransform(-77.5,-20.6,0.714,0.714);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-53,-62.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.5,-62.2,155,124.4);
p.frameBounds = [rect];


(lib.hero1_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// glasses
	this.instance = new lib.girl1_glasses1();
	this.instance.setTransform(-504.1,128,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hf
	this.instance_1 = new lib.girl1_hf0();
	this.instance_1.setTransform(-582.1,-113.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// lips
	this.instance_2 = new lib.girl1_lips0();
	this.instance_2.setTransform(-343,217.9,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// lash
	this.instance_3 = new lib.girl1_lash0();
	this.instance_3.setTransform(-480.7,111.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// shadows
	this.instance_4 = new lib.girl1_shad0();
	this.instance_4.setTransform(-472.3,119.9,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// rouge
	this.instance_5 = new lib.girl1_rouge1();
	this.instance_5.setTransform(-458.5,209.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// eyebrowes
	this.instance_6 = new lib.eyebrows();
	this.instance_6.setTransform(-448.8,106.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// head
	this.instance_7 = new lib.girl1_head();
	this.instance_7.setTransform(-496.6,-20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// scarf
	this.instance_8 = new lib.girl1_scarf01();
	this.instance_8.setTransform(-380.8,269.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// jacket
	this.instance_9 = new lib.girl1_jacket1();
	this.instance_9.setTransform(-485.1,280.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

	// top
	this.instance_10 = new lib.girl1_top1();
	this.instance_10.setTransform(-431.1,288.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(1));

	// bot
	this.instance_11 = new lib.girl1_bot1();
	this.instance_11.setTransform(-429.1,397.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(1));

	// sh
	this.instance_12 = new lib.girl1_sh1();
	this.instance_12.setTransform(-411.1,606.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	// socks
	this.instance_13 = new lib.girl1_socks01();
	this.instance_13.setTransform(-418.1,516.3);

	this.shape = new cjs.Shape();
	this.shape.graphics.bf(cjs.SpriteSheetUtils.extractFrame(ss["storage_atlas_25"],13), null, new cjs.Matrix2D(1,0,0,1,-187,-107.8)).s().p("AAHCUIgHgiQAAgQgGgIIgCgWIgBgRQABgfAQioIABgJIAAE7IgCgKg");
	this.shape.setTransform(-231.1,624.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_13}]}).wait(1));

	// body
	this.instance_14 = new lib.girl1_body();
	this.instance_14.setTransform(-529.1,249.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// jacket copy
	this.instance_15 = new lib.girl1_jacketb1();
	this.instance_15.setTransform(-383.9,279.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

	// hb
	this.instance_16 = new lib.girl1_hb0();
	this.instance_16.setTransform(-485.6,36.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1));

	// shadow
	this.instance_17 = new lib.shadow();
	this.instance_17.setTransform(-476.6,603.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-582.1,-113.3,493.9,804.5);
p.frameBounds = [rect];


(lib.hero1_jacket8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl1_jacket8();
	this.instance.setTransform(-51.9,-51.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl1_jacketb8();
	this.instance_2.setTransform(-29.1,-51.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.9,-86.8,106.7,124.1);
p.frameBounds = [rect];


(lib.hero1_jacket7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl1_jacket7();
	this.instance.setTransform(-105.1,-49.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl1_jacketb7();
	this.instance_2.setTransform(-66.1,-51.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105.1,-86.8,208.1,168.4);
p.frameBounds = [rect];


(lib.hero1_jacket6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl1_jacket6();
	this.instance.setTransform(-97.1,-51.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl1_jacketb6();
	this.instance_2.setTransform(-30.1,-54.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-97.1,-86.8,195.9,129.3);
p.frameBounds = [rect];


(lib.hero1_jacket5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl1_jacket5();
	this.instance.setTransform(-98.1,-51.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl1_jacketb5();
	this.instance_2.setTransform(-25.1,-51.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.1,-86.8,198.3,140.1);
p.frameBounds = [rect];


(lib.hero1_jacket4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl1_jacket4();
	this.instance.setTransform(-99.1,-53.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl1_jacketb4();
	this.instance_2.setTransform(-26.1,-53.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.1,-86.8,198.3,127.9);
p.frameBounds = [rect];


(lib.hero1_jacket3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl1_jacket3();
	this.instance.setTransform(-99.1,-51.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl1_jacketb3();
	this.instance_2.setTransform(-28.1,-52.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.1,-86.8,199,155.4);
p.frameBounds = [rect];


(lib.hero1_jacket2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl1_jacket2();
	this.instance.setTransform(-99.1,-53.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl1_jacketb2();
	this.instance_2.setTransform(-47.1,-55.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.1,-86.8,195.9,215.8);
p.frameBounds = [rect];


(lib.hero1_jacket1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_jacket1
	this.instance = new lib.girl1_jacket1();
	this.instance.setTransform(-98.1,-51.6,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50.6,-86.8,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// girl1_jacketb1
	this.instance_2 = new lib.girl1_jacketb1();
	this.instance_2.setTransform(-36.1,-53.3,0.606,0.606);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-98.1,-86.8,197.1,151.7);
p.frameBounds = [rect];


(lib.hero1_bottom8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl1_bot8();
	this.instance.setTransform(-65,-20.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-59.9,135.6,203.8);
p.frameBounds = [rect];


(lib.hero1_bottom7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl1_bot7();
	this.instance.setTransform(-70.5,-13.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.5,-59.9,151.4,136.4);
p.frameBounds = [rect];


(lib.hero1_bottom6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl1_bot6();
	this.instance.setTransform(-63.5,-15.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.5,-59.9,134.3,126.5);
p.frameBounds = [rect];


(lib.hero1_bottom5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl1_bot5();
	this.instance.setTransform(-78.5,-15.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.5,-59.9,162,141.6);
p.frameBounds = [rect];


(lib.hero1_bottom4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl1_bot4();
	this.instance.setTransform(-70.5,-13.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.5,-59.9,148.8,149.5);
p.frameBounds = [rect];


(lib.hero1_bottom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl1_bot3();
	this.instance.setTransform(-66.5,-15.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.5,-59.9,133.7,197.6);
p.frameBounds = [rect];


(lib.hero1_bottom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl1_bot2();
	this.instance.setTransform(-64.5,-14.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.5,-59.9,134.3,132.7);
p.frameBounds = [rect];


(lib.hero1_bottom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// girl1_bot1
	this.instance = new lib.girl1_bot1();
	this.instance.setTransform(-67.5,-13.8,0.658,0.658);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// hanger
	this.instance_1 = new lib.hanger_img();
	this.instance_1.setTransform(-50,-59.9,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-59.9,135,119.9);
p.frameBounds = [rect];


(lib.headdress_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_hat1();
	this.instance.setTransform(-54.1,-63.3,0.442,0.442,19.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIHfIAAu9IYRAAIAAO9g");
	this.shape.setTransform(-0.5,-7.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.8,-63.3,163.6,126.7);
p.frameBounds = [rect];


(lib.hair_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg3_6();
	this.instance.setTransform(-53.5,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.6,107,111.4);
p.frameBounds = [rect];


(lib.hair_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg2_6();
	this.instance.setTransform(-53.9,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-55.6,107.9,111.4);
p.frameBounds = [rect];


(lib.hair_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg1_6();
	this.instance.setTransform(-53.5,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.6,107,111.4);
p.frameBounds = [rect];


(lib.hair_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg3_5();
	this.instance.setTransform(-53.5,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.6,107,111.4);
p.frameBounds = [rect];


(lib.hair_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg2_5();
	this.instance.setTransform(-53.9,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-55.6,107.9,111.4);
p.frameBounds = [rect];


(lib.hair_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg1_5();
	this.instance.setTransform(-53.5,-56.9,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-56.9,107,114);
p.frameBounds = [rect];


(lib.hair_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg3_4();
	this.instance.setTransform(-53.9,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-55.6,107.9,111.4);
p.frameBounds = [rect];


(lib.hair_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg2_4();
	this.instance.setTransform(-53.9,-55.7,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-55.7,107.9,111.4);
p.frameBounds = [rect];


(lib.hair_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg1_4();
	this.instance.setTransform(-53.5,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.6,107,111.4);
p.frameBounds = [rect];


(lib.hair_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg3_3();
	this.instance.setTransform(-53.5,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.6,107,111.4);
p.frameBounds = [rect];


(lib.hair_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg2_3();
	this.instance.setTransform(-53.9,-55.7,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-55.7,107.9,111.4);
p.frameBounds = [rect];


(lib.hair_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg1_3();
	this.instance.setTransform(-53.5,-55.6,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.6,107,111.4);
p.frameBounds = [rect];


(lib.hair_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg3_2();
	this.instance.setTransform(-53.5,-55.7,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.7,107,111.4);
p.frameBounds = [rect];


(lib.hair_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg2_2();
	this.instance.setTransform(-53.5,-55.7,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.7,107,111.4);
p.frameBounds = [rect];


(lib.hair_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg1_2();
	this.instance.setTransform(-53.5,-55.7,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.7,107,111.4);
p.frameBounds = [rect];


(lib.hair_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg3_1();
	this.instance.setTransform(-53.9,-55.7,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.9,-55.7,107.9,111.4);
p.frameBounds = [rect];


(lib.hair_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg2_1();
	this.instance.setTransform(-53.5,-55.7,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.7,107,111.4);
p.frameBounds = [rect];


(lib.hair_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_hairg1_1();
	this.instance.setTransform(-53.5,-55.7,0.87,0.87);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-55.7,107,111.4);
p.frameBounds = [rect];


(lib.glasses_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_glasses1();
	this.instance.setTransform(-61.4,-20.3,0.395,0.395);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqVFlIAArJIUrAAIAALJg");
	this.shape.setTransform(-0.4,-2.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.6,-38.3,132.5,71.5);
p.frameBounds = [rect];


(lib.glasses_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_glasses1();
	this.instance.setTransform(-78.5,-32.1,0.338,0.338);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtBGcIAAs3IaDAAIAAM3g");
	this.shape.setTransform(0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.5,-41.4,167,82.5);
p.frameBounds = [rect];


(lib.glasses_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_glasses1();
	this.instance.setTransform(-79.6,-27.1,0.365,0.365);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtJGDIAAsFIaTAAIAAMFg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.2,-38.7,168.5,77.5);
p.frameBounds = [rect];


(lib.girl3_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl3_top1();
	this.instance.setTransform(4,15.1);

	this.instance_1 = new lib.girl3_top2();
	this.instance_1.setTransform(-36.2,18);

	this.instance_2 = new lib.girl3_top3();
	this.instance_2.setTransform(41,29.1);

	this.instance_3 = new lib.girl3_top4();
	this.instance_3.setTransform(5.9,60);

	this.instance_4 = new lib.girl3_top5();
	this.instance_4.setTransform(-13,20.5);

	this.instance_5 = new lib.girl3_top6();
	this.instance_5.setTransform(4,25);

	this.instance_6 = new lib.girl3_top7();
	this.instance_6.setTransform(37.1,27.7);

	this.instance_7 = new lib.girl3_top8();
	this.instance_7.setTransform(-0.5,25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(4,15.1,227,115);
p.frameBounds = [rect, new cjs.Rectangle(-36.2,18,288,151), new cjs.Rectangle(41,29.1,165,92), new cjs.Rectangle(5.9,60,220,64), new cjs.Rectangle(-13,20.5,257,120), new cjs.Rectangle(4,25,226,115), new cjs.Rectangle(37.1,27.7,171,108), new cjs.Rectangle(-0.5,25,236,130)];


(lib.girl3_socks = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.girl3_socks1();
	this.instance.setTransform(0.1,19.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,19.2,267,241);
p.frameBounds = [rect, null];


(lib.girl3_shad = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl3_shad0();
	this.instance.setTransform(-11.4,-1.7,0.72,0.72);

	this.instance_1 = new lib.girl3_shad1();
	this.instance_1.setTransform(-11.4,-1.7,0.72,0.72);

	this.instance_2 = new lib.girl3_shad2();
	this.instance_2.setTransform(-11.4,-1.7,0.72,0.72);

	this.instance_3 = new lib.girl3_shad3();
	this.instance_3.setTransform(-11.4,-1.7,0.72,0.72);

	this.instance_4 = new lib.girl3_shad4();
	this.instance_4.setTransform(-11.4,-1.7,0.72,0.72);

	this.instance_5 = new lib.girl3_shad5();
	this.instance_5.setTransform(-11.4,-1.7,0.72,0.72);

	this.instance_6 = new lib.girl3_shad6();
	this.instance_6.setTransform(-11.4,-1.7,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-11.4,-1.7,280.8,109.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.girl3_sh = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.girl3_sh1();
	this.instance.setTransform(2,3);

	this.instance_1 = new lib.girl3_sh2();
	this.instance_1.setTransform(1.8,28.2);

	this.instance_2 = new lib.girl3_sh3();
	this.instance_2.setTransform(2.1,30.2);

	this.instance_3 = new lib.girl3_sh4();
	this.instance_3.setTransform(1,24.8);

	this.instance_4 = new lib.girl3_sh5();
	this.instance_4.setTransform(2.5,22.2);

	this.instance_5 = new lib.girl3_sh6();
	this.instance_5.setTransform(-1,12.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,3,268,88);
p.frameBounds = [rect, new cjs.Rectangle(1.8,28.2,269,63), new cjs.Rectangle(2.1,30.2,269,62), new cjs.Rectangle(1,24.8,271,71), new cjs.Rectangle(2.5,22.2,270,71), new cjs.Rectangle(-1,12.9,273,88), null];


(lib.girl3_scarf = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.girl3_scarf1();
	this.instance.setTransform(0,-1.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-1.5,157,288);
p.frameBounds = [rect, null];


(lib.girl3_rouges = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl3_rouge1();
	this.instance.setTransform(-39.6,-57.5,0.72,0.72);

	this.instance_1 = new lib.girl3_rouge2();
	this.instance_1.setTransform(-39.6,-57.5,0.72,0.72);

	this.instance_2 = new lib.girl3_rouge3();
	this.instance_2.setTransform(-39.6,-57.5,0.72,0.72);

	this.instance_3 = new lib.girl3_rouge4();
	this.instance_3.setTransform(-39.6,-57.5,0.72,0.72);

	this.instance_4 = new lib.girl3_rouge5();
	this.instance_4.setTransform(-39.6,-57.5,0.72,0.72);

	this.instance_5 = new lib.girl3_rouge6();
	this.instance_5.setTransform(-39.6,-57.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-39.6,-57.5,352.8,129.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, null];


(lib.girl3_lips = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl3_lips0();
	this.instance.setTransform(-0.1,-0.1,0.72,0.72);

	this.instance_1 = new lib.girl3_lips1();
	this.instance_1.setTransform(-0.1,-0.1,0.72,0.72);

	this.instance_2 = new lib.girl3_lips2();
	this.instance_2.setTransform(-0.1,-0.1,0.72,0.72);

	this.instance_3 = new lib.girl3_lips3();
	this.instance_3.setTransform(-0.1,-0.1,0.72,0.72);

	this.instance_4 = new lib.girl3_lips4();
	this.instance_4.setTransform(-0.1,-0.1,0.72,0.72);

	this.instance_5 = new lib.girl3_lips5();
	this.instance_5.setTransform(-0.1,-0.1,0.72,0.72);

	this.instance_6 = new lib.girl3_lips6();
	this.instance_6.setTransform(-0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.1,40.3,33.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.girl3_lash = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl3_lash0();
	this.instance.setTransform(-16.6,-25.3,0.72,0.72);

	this.instance_1 = new lib.girl3_lash1();
	this.instance_1.setTransform(-16.6,-25.3,0.72,0.72);

	this.instance_2 = new lib.girl3_lash2();
	this.instance_2.setTransform(-16.6,-25.3,0.72,0.72);

	this.instance_3 = new lib.girl3_lash3();
	this.instance_3.setTransform(-16.6,-25.3,0.72,0.72);

	this.instance_4 = new lib.girl3_lash4();
	this.instance_4.setTransform(-16.6,-25.3,0.72,0.72);

	this.instance_5 = new lib.girl3_lash5();
	this.instance_5.setTransform(-16.6,-25.3,0.72,0.72);

	this.instance_6 = new lib.girl3_lash6();
	this.instance_6.setTransform(-16.6,-25.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16.6,-25.3,297.3,124.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.girl3_jacketb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.girl3_jacketb1();
	this.instance.setTransform(111.4,2.5);

	this.instance_1 = new lib.girl3_jacketb2();
	this.instance_1.setTransform(113.3,-0.7);

	this.instance_2 = new lib.girl3_jacketb3();
	this.instance_2.setTransform(97.8,-1);

	this.instance_3 = new lib.girl3_jacketb4();
	this.instance_3.setTransform(89.7,-2.9);

	this.instance_4 = new lib.girl3_jacketb5();
	this.instance_4.setTransform(2.5,-1.1);

	this.instance_5 = new lib.girl3_jacketb6();
	this.instance_5.setTransform(117.3,-4.4);

	this.instance_6 = new lib.girl3_jacketb7();
	this.instance_6.setTransform(108.1,1.6);

	this.instance_7 = new lib.girl3_jacketb8();
	this.instance_7.setTransform(107.9,4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(111.4,2.5,102,145);
p.frameBounds = [rect, new cjs.Rectangle(113.3,-0.7,116,170), new cjs.Rectangle(97.8,-1,129,219), new cjs.Rectangle(89.7,-2.9,147,197), new cjs.Rectangle(2.5,-1.1,237,347), new cjs.Rectangle(117.3,-4.4,104,175), new cjs.Rectangle(108.1,1.6,119,208), new cjs.Rectangle(107.9,4,113,159), null];


(lib.girl3_jacket = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl3_jacket1();
	this.instance.setTransform(1.3,5);

	this.instance_1 = new lib.girl3_jacket2();
	this.instance_1.setTransform(39,0);

	this.instance_2 = new lib.girl3_jacket3();
	this.instance_2.setTransform(-2,3.2);

	this.instance_3 = new lib.girl3_jacket4();
	this.instance_3.setTransform(3.2,2.3);

	this.instance_4 = new lib.girl3_jacket5();
	this.instance_4.setTransform(-53.6,0);

	this.instance_5 = new lib.girl3_jacket6();
	this.instance_5.setTransform(57.8,-3.5);

	this.instance_6 = new lib.girl3_jacket7();
	this.instance_6.setTransform(1.8,4.3);

	this.instance_7 = new lib.girl3_jacket8();
	this.instance_7.setTransform(5,5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.3,5,300,161);
p.frameBounds = [rect, new cjs.Rectangle(39,0,246,178), new cjs.Rectangle(-2,3.2,304,224), new cjs.Rectangle(3.2,2.3,295,203), new cjs.Rectangle(-53.6,0,376,358), new cjs.Rectangle(57.8,-3.5,214,180), new cjs.Rectangle(1.8,4.3,298,229), new cjs.Rectangle(5,5,300,166), null];


(lib.girl3_hf = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl3_hf0();
	this.instance.setTransform(0.3,2,0.72,0.72);

	this.instance_1 = new lib.girl3_hf1();
	this.instance_1.setTransform(-32.9,0.4,0.72,0.72);

	this.instance_2 = new lib.girl3_hf2();
	this.instance_2.setTransform(21.4,4.4,0.72,0.72);

	this.instance_3 = new lib.girl3_hf3();
	this.instance_3.setTransform(-2.7,7,0.72,0.72);

	this.instance_4 = new lib.girl3_hf4();
	this.instance_4.setTransform(-66.3,-21.3,0.72,0.72);

	this.instance_5 = new lib.girl3_hf5();
	this.instance_5.setTransform(1.5,-21.2,0.72,0.72);

	this.instance_6 = new lib.girl3_hf6();
	this.instance_6.setTransform(-18.3,-1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,2,384.5,262.1);
p.frameBounds = [rect, new cjs.Rectangle(-32.9,0.4,429.9,362.2), new cjs.Rectangle(21.4,4.4,344.2,295.2), new cjs.Rectangle(-2.7,7,388.8,480.3), new cjs.Rectangle(-66.3,-21.3,494.7,365.8), new cjs.Rectangle(1.5,-21.2,368.7,266.4), new cjs.Rectangle(-18.3,-1,400.3,392.4)];


(lib.girl3_hb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl3_hb0();
	this.instance.setTransform(35.9,70.9,0.72,0.72);

	this.instance_1 = new lib.girl3_hb1();
	this.instance_1.setTransform(0,29.2,0.72,0.72);

	this.instance_2 = new lib.girl3_hb2();
	this.instance_2.setTransform(-100.6,-35.5,0.72,0.72);

	this.instance_3 = new lib.girl3_hb3();
	this.instance_3.setTransform(46,24.1,0.72,0.72);

	this.instance_4 = new lib.girl3_hb4();
	this.instance_4.setTransform(11.6,51.4,0.72,0.72);

	this.instance_5 = new lib.girl3_hb5();
	this.instance_5.setTransform(8.2,41.1,0.72,0.72);

	this.instance_6 = new lib.girl3_hb6();
	this.instance_6.setTransform(0.1,83.2,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(35.9,70.9,317.5,230.4);
p.frameBounds = [rect, new cjs.Rectangle(0,29.2,362.9,289.5), new cjs.Rectangle(-100.6,-35.5,601.2,681.1), new cjs.Rectangle(46,24.1,275.1,447.9), new cjs.Rectangle(11.6,51.4,360.7,280.8), new cjs.Rectangle(8.2,41.1,347.8,647.3), new cjs.Rectangle(0.1,83.2,367.9,232.6)];


(lib.girl3_eyebrows_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl3_eyebrows();
	this.instance.setTransform(-0.5,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.5,-0.1,164.9,7.9);
p.frameBounds = [rect];


(lib.girl3_bot = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl3_bot1();
	this.instance.setTransform(0.5,11.3);

	this.instance_1 = new lib.girl3_bot2();
	this.instance_1.setTransform(0.5,6.2);

	this.instance_2 = new lib.girl3_bot3();
	this.instance_2.setTransform(-19,6.8);

	this.instance_3 = new lib.girl3_bot4();
	this.instance_3.setTransform(1,9.3);

	this.instance_4 = new lib.girl3_bot5();
	this.instance_4.setTransform(-10.9,13);

	this.instance_5 = new lib.girl3_bot6();
	this.instance_5.setTransform(-7.1,7.4);

	this.instance_6 = new lib.girl3_bot7();
	this.instance_6.setTransform(-5.9,8);

	this.instance_7 = new lib.girl3_bot8();
	this.instance_7.setTransform(-9.6,9.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,11.3,220,105);
p.frameBounds = [rect, new cjs.Rectangle(0.5,6.2,219,120), new cjs.Rectangle(-19,6.8,264,231), new cjs.Rectangle(1,9.3,222,109), new cjs.Rectangle(-10.9,13,237,126), new cjs.Rectangle(-7.1,7.4,240,138), new cjs.Rectangle(-5.9,8,240,137), new cjs.Rectangle(-9.6,9.1,243,144)];


(lib.girl3_bag = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("A4YUoMANYgpPIItAAQhOA5AAAJIABAJQAdAiAtgHQAygHAUgHQATgGAxgcQApgcA/gHIAKAJQAGAIAAAHQAAAGgKAZQgKAZAAAVQAABQA6AAQAmAAAfgjQA0g8AEgDQAMgJAcgPQAcgQAagbQAIgJAHgVIFUAAMANJApKg");
	var mask_graphics_1 = new cjs.Graphics().p("A4YUoMANYgpPIItAAQhOA5AAAJIABAJQAdAiAtgHQAygHAUgHQATgGAxgcQApgcA/gHIAKAJQAGAIAAAHQAAAGgKAZQgKAZAAAVQAABQA6AAQAmAAAfgjQA0g8AEgDQAMgJAcgPQAcgQAagbQAIgJAHgVIFUAAMANJApKg");
	var mask_graphics_2 = new cjs.Graphics().p("A4YUoMANYgpPIItAAQhOA5AAAJIABAJQAdAiAtgHQAygHAUgHQATgGAxgcQApgcA/gHIAKAJQAGAIAAAHQAAAGgKAZQgKAZAAAVQAABQA6AAQAmAAAfgjQA0g8AEgDQAMgJAcgPQAcgQAagbQAIgJAHgVIFUAAMANJApKg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:72.9,y:134.8}).wait(1).to({graphics:mask_graphics_1,x:72.9,y:134.8}).wait(1).to({graphics:mask_graphics_2,x:72.9,y:134.8}).wait(1).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1 copy
	this.instance = new lib.girl3_bag1();
	this.instance.setTransform(7,1);

	this.instance_1 = new lib.girl3_bag2();
	this.instance_1.setTransform(24.3,4.8);

	this.instance_2 = new lib.girl3_bag3();
	this.instance_2.setTransform(31.1,1.3);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(7,2.8,101,208.3);
p.frameBounds = [rect, new cjs.Rectangle(24.3,4.8,113,232), new cjs.Rectangle(31.1,2.8,82,158.6), null];


(lib.girl2_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl2_top1();
	this.instance.setTransform(3.3,6.1);

	this.instance_1 = new lib.girl2_top2();
	this.instance_1.setTransform(-12.3,0);

	this.instance_2 = new lib.girl2_top3();
	this.instance_2.setTransform(18.3,9.1);

	this.instance_3 = new lib.girl2_top4();
	this.instance_3.setTransform(-73,-38.9);

	this.instance_4 = new lib.girl2_top5();
	this.instance_4.setTransform(-73,-39);

	this.instance_5 = new lib.girl2_top6();
	this.instance_5.setTransform(-73,-39);

	this.instance_6 = new lib.girl2_top7();
	this.instance_6.setTransform(-6,2.2);

	this.instance_7 = new lib.girl2_top8();
	this.instance_7.setTransform(-72.7,-38.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(3.3,6.1,210,112);
p.frameBounds = [rect, new cjs.Rectangle(-12.3,0,243,120), new cjs.Rectangle(18.3,9.1,178,109), new cjs.Rectangle(-73,-38.9,376,180), new cjs.Rectangle(-73,-39,375,167), new cjs.Rectangle(-73,-39,377,166), new cjs.Rectangle(-6,2.2,229,121), new cjs.Rectangle(-72.7,-38.1,375,181)];


(lib.girl2_socks = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl2_socks1();
	this.instance.setTransform(-0.7,10.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.7,10.6,205,273);
p.frameBounds = [rect, null];


(lib.girl2_shadows = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl2_shad0();
	this.instance.setTransform(-18,-17.1,0.72,0.72);

	this.instance_1 = new lib.girl2_shad1();
	this.instance_1.setTransform(-18,-17.1,0.72,0.72);

	this.instance_2 = new lib.girl2_shad2();
	this.instance_2.setTransform(-18,-17.1,0.72,0.72);

	this.instance_3 = new lib.girl2_shad3();
	this.instance_3.setTransform(-18,-17.1,0.72,0.72);

	this.instance_4 = new lib.girl2_shad4();
	this.instance_4.setTransform(-18,-17.1,0.72,0.72);

	this.instance_5 = new lib.girl2_shad5();
	this.instance_5.setTransform(-18,-17.1,0.72,0.72);

	this.instance_6 = new lib.girl2_shad6();
	this.instance_6.setTransform(-18,-17.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-17.1,316.1,138.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.girl2_sh = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl2_sh1();
	this.instance.setTransform(4,8);

	this.instance_1 = new lib.girl2_sh2();
	this.instance_1.setTransform(7.3,28);

	this.instance_2 = new lib.girl2_sh3();
	this.instance_2.setTransform(7.1,23.2);

	this.instance_3 = new lib.girl2_sh4();
	this.instance_3.setTransform(3,23.8);

	this.instance_4 = new lib.girl2_sh5();
	this.instance_4.setTransform(6.8,26.1);

	this.instance_5 = new lib.girl2_sh6();
	this.instance_5.setTransform(6.9,24.1);

	this.instance_6 = new lib.girl2_sh7();
	this.instance_6.setTransform(5.3,25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(4,8,189,77);
p.frameBounds = [rect, new cjs.Rectangle(7.3,28,186,56), new cjs.Rectangle(7.1,23.2,186,61), new cjs.Rectangle(3,23.8,192,61), new cjs.Rectangle(6.8,26.1,187,61), new cjs.Rectangle(6.9,24.1,186,61), new cjs.Rectangle(5.3,25,189,60), null];


(lib.girl2_rouges = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.girl1_rouge1();

	this.instance_1 = new lib.girl1_rouge2();
	this.instance_1.setTransform(-27,-58.4);

	this.instance_2 = new lib.girl1_rouge3();
	this.instance_2.setTransform(-20.9,-58.4);

	this.instance_3 = new lib.girl1_rouge4();
	this.instance_3.setTransform(-39.9,-58.4);

	this.instance_4 = new lib.girl1_rouge5();
	this.instance_4.setTransform(-39.9,-58.4);

	this.instance_5 = new lib.girl1_rouge6();
	this.instance_5.setTransform(-38.7,-58.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,269,50);
p.frameBounds = [rect, new cjs.Rectangle(-27,-58.4,322,130), new cjs.Rectangle(-20.9,-58.4,306,130), rect=new cjs.Rectangle(-39.9,-58.4,352,130), rect, new cjs.Rectangle(-38.7,-58.4,352,130), null];


(lib.girl2_lips = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl2_lips0();
	this.instance.setTransform(0.1,0.2,0.72,0.72);

	this.instance_1 = new lib.girl2_lips1();
	this.instance_1.setTransform(0.1,0.2,0.72,0.72);

	this.instance_2 = new lib.girl2_lips2();
	this.instance_2.setTransform(0.1,0.2,0.72,0.72);

	this.instance_3 = new lib.girl2_lips3();
	this.instance_3.setTransform(0.1,0.2,0.72,0.72);

	this.instance_4 = new lib.girl2_lips4();
	this.instance_4.setTransform(0.1,0.2,0.72,0.72);

	this.instance_5 = new lib.girl2_lips5();
	this.instance_5.setTransform(0.1,0.2,0.72,0.72);

	this.instance_6 = new lib.girl2_lips6();
	this.instance_6.setTransform(0.1,0.2,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,0.2,43.9,36.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.girl2_lash = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl2_lash0();
	this.instance.setTransform(-18,-27.2,0.72,0.72);

	this.instance_1 = new lib.girl2_lash1();
	this.instance_1.setTransform(-18,-27.2,0.72,0.72);

	this.instance_2 = new lib.girl2_lash2();
	this.instance_2.setTransform(-18,-27.2,0.72,0.72);

	this.instance_3 = new lib.girl2_lash3();
	this.instance_3.setTransform(-18,-27.2,0.72,0.72);

	this.instance_4 = new lib.girl2_lash4();
	this.instance_4.setTransform(-18,-27.2,0.72,0.72);

	this.instance_5 = new lib.girl2_lash5();
	this.instance_5.setTransform(-18,-27.2,0.72,0.72);

	this.instance_6 = new lib.girl2_lash6();
	this.instance_6.setTransform(-18,-27.2,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-27.2,324,132.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.girl2_jacketb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.girl2_jacketb1();
	this.instance.setTransform(102.9,38);

	this.instance_1 = new lib.girl2_jacketb2();
	this.instance_1.setTransform(107.8,41);

	this.instance_2 = new lib.girl2_jacketb3();
	this.instance_2.setTransform(75.8,40);

	this.instance_3 = new lib.girl2_jacketb4();
	this.instance_3.setTransform(123.8,40.6);

	this.instance_4 = new lib.girl2_jacketb5();
	this.instance_4.setTransform(125.1,43.3);

	this.instance_5 = new lib.girl2_jacketb6();
	this.instance_5.setTransform(137,37.5);

	this.instance_6 = new lib.girl2_jacketb7();
	this.instance_6.setTransform(114.3,39);

	this.instance_7 = new lib.girl2_jacketb8();
	this.instance_7.setTransform(129.6,38.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(102.9,38,159,153);
p.frameBounds = [rect, new cjs.Rectangle(107.8,41,141,244), new cjs.Rectangle(75.8,40,210,246), new cjs.Rectangle(123.8,40.6,114,142), new cjs.Rectangle(125.1,43.3,99,142), new cjs.Rectangle(137,37.5,102,52), new cjs.Rectangle(114.3,39,126,190), new cjs.Rectangle(129.6,38.4,111,140), null];


(lib.girl2_jacket = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl2_jacket1();
	this.instance.setTransform(0,1.2);

	this.instance_1 = new lib.girl2_jacket2();
	this.instance_1.setTransform(-1.8,3.1);

	this.instance_2 = new lib.girl2_jacket3();
	this.instance_2.setTransform(-5.9,0.3);

	this.instance_3 = new lib.girl2_jacket4();
	this.instance_3.setTransform(-1.6,1);

	this.instance_4 = new lib.girl2_jacket5();
	this.instance_4.setTransform(-1.9,3);

	this.instance_5 = new lib.girl2_jacket6();
	this.instance_5.setTransform(31.1,36);

	this.instance_6 = new lib.girl2_jacket7();
	this.instance_6.setTransform(-2,3.8);

	this.instance_7 = new lib.girl2_jacket8();
	this.instance_7.setTransform(-4.9,3.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,1.2,381,194);
p.frameBounds = [rect, new cjs.Rectangle(-1.8,3.1,381,294), new cjs.Rectangle(-5.9,0.3,391,286), new cjs.Rectangle(-1.6,1,383,185), new cjs.Rectangle(-1.9,3,384,196), new cjs.Rectangle(31.1,36,303,233), new cjs.Rectangle(-2,3.8,383,237), new cjs.Rectangle(-4.9,3.2,387,182), null];


(lib.girl2_hfall = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl2_hf0();
	this.instance.setTransform(0.5,0.3,0.72,0.72);

	this.instance_1 = new lib.girl2_hf1();
	this.instance_1.setTransform(-7,151.8,0.72,0.72);

	this.instance_2 = new lib.girl2_hf2();
	this.instance_2.setTransform(-6,139.6,0.72,0.72);

	this.instance_3 = new lib.girl2_hf3();
	this.instance_3.setTransform(-76.2,105.3,0.72,0.72);

	this.instance_4 = new lib.girl2_hf4();
	this.instance_4.setTransform(-47.1,21.8,0.72,0.72);

	this.instance_5 = new lib.girl2_hf5();
	this.instance_5.setTransform(-29.3,137.1,0.72,0.72);

	this.instance_6 = new lib.girl2_hf6();
	this.instance_6.setTransform(-23,150.4,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.3,352.1,392.4);
p.frameBounds = [rect, new cjs.Rectangle(-7,151.8,491.1,487.5), new cjs.Rectangle(-6,139.6,358.6,244.8), new cjs.Rectangle(-76.2,105.3,497.5,289.5), new cjs.Rectangle(-47.1,21.8,436.3,424.8), new cjs.Rectangle(-29.3,137.1,412.6,596.8), new cjs.Rectangle(-23,150.4,408.3,434.2)];


(lib.girl2_hb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl2_hb0();
	this.instance.setTransform(11.6,166.8,0.72,0.72);

	this.instance_1 = new lib.girl2_hb1();
	this.instance_1.setTransform(10.3,165.6,0.72,0.72);

	this.instance_2 = new lib.girl2_hb2();
	this.instance_2.setTransform(-2.5,209.8,0.72,0.72);

	this.instance_3 = new lib.girl2_hb3();
	this.instance_3.setTransform(-11.2,188.6,0.72,0.72);

	this.instance_4 = new lib.girl2_hb4();
	this.instance_4.setTransform(-12.8,139,0.72,0.72);

	this.instance_5 = new lib.girl2_hb5();
	this.instance_5.setTransform(9.2,158,0.72,0.72);

	this.instance_6 = new lib.girl2_hb6();
	this.instance_6.setTransform(9.5,173.2,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(11.6,166.8,331.9,287.3);
p.frameBounds = [rect, new cjs.Rectangle(10.3,165.6,504.7,532.8), new cjs.Rectangle(-2.5,209.8,361.5,561.6), new cjs.Rectangle(-11.2,188.6,369.3,285.8), new cjs.Rectangle(-12.8,139,381.6,385.9), new cjs.Rectangle(9.2,158,345.6,308.9), new cjs.Rectangle(9.5,173.2,342,386.7)];


(lib.girl2_hand = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AoxFTQBHhAAAhsQAAgdgGgdQgGgeACgQQACgQAbgxQAbg0gIgkQgIgjgPgSQgQgUgUAAQgYAAggA0QgOAWgXArIgav1ISoiaMABFAk8IyoA/g");
	var mask_graphics_1 = new cjs.Graphics().p("AoxFTQBHhAAAhsQAAgdgGgdQgGgeACgQQACgQAbgxQAbg0gIgkQgIgjgPgSQgQgUgUAAQgYAAggA0QgOAWgXArIgav1ISoiaMABFAk8IyoA/g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:53.9,y:38.2}).wait(1).to({graphics:mask_graphics_1,x:53.9,y:38.2}).wait(1).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1 copy
	this.instance = new lib.girl2_hand1();
	this.instance.setTransform(-2.3,-27.7,0.769,0.769);

	this.instance_1 = new lib.girl2_hand2();
	this.instance_1.setTransform(-1.3,-31);

	this.instance.mask = this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-2.3,-27.7,80,133);
p.frameBounds = [rect, new cjs.Rectangle(-1.3,-31,76,145), null];


(lib.girl2_glasses = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl2_glasses1();
	this.instance.setTransform(-15.9,-10.1,0.719,0.719);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-15.9,-10.1,334.5,136.7);
p.frameBounds = [rect, null];


(lib.girl2_eyebrows_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl2_eyebrows();
	this.instance.setTransform(-0.4,-0.3,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.4,-0.3,218.9,14.4);
p.frameBounds = [rect];


(lib.girl2_bot = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl2_bot1();
	this.instance.setTransform(1,13.3);

	this.instance_1 = new lib.girl2_bot2();
	this.instance_1.setTransform(-12,14.2);

	this.instance_2 = new lib.girl2_bot3();
	this.instance_2.setTransform(-9.9,15);

	this.instance_3 = new lib.girl2_bot4();
	this.instance_3.setTransform(-5,15.1);

	this.instance_4 = new lib.girl2_bot5();
	this.instance_4.setTransform(-3.4,15.9);

	this.instance_5 = new lib.girl2_bot6();
	this.instance_5.setTransform(-8.9,16.8);

	this.instance_6 = new lib.girl2_bot7();
	this.instance_6.setTransform(-2.4,14.1);

	this.instance_7 = new lib.girl2_bot8();
	this.instance_7.setTransform(-18.2,14.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,13.3,206,118);
p.frameBounds = [rect, new cjs.Rectangle(-12,14.2,237,138), new cjs.Rectangle(-9.9,15,225,110), new cjs.Rectangle(-5,15.1,211,114), new cjs.Rectangle(-3.4,15.9,210,115), new cjs.Rectangle(-8.9,16.8,228,112), new cjs.Rectangle(-2.4,14.1,209,239), new cjs.Rectangle(-18.2,14.2,238,188)];


(lib.girl2_bag = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl2_bag1();
	this.instance.setTransform(0,3);

	this.instance_1 = new lib.girl2_bag2();
	this.instance_1.setTransform(4.8,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,3,126,271);
p.frameBounds = [rect, new cjs.Rectangle(4.8,0,132,307), null];


(lib.girl1_tops = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl1_top1();
	this.instance.setTransform(2,12.7);

	this.instance_1 = new lib.girl1_top2();
	this.instance_1.setTransform(4.3,12);

	this.instance_2 = new lib.girl1_top3();
	this.instance_2.setTransform(-14.1,13.9);

	this.instance_3 = new lib.girl1_top4();
	this.instance_3.setTransform(-50,13);

	this.instance_4 = new lib.girl1_top5();
	this.instance_4.setTransform(-51,14);

	this.instance_5 = new lib.girl1_top6();
	this.instance_5.setTransform(34.6,12.1);

	this.instance_6 = new lib.girl1_top7();
	this.instance_6.setTransform(-52.1,8);

	this.instance_7 = new lib.girl1_top8();
	this.instance_7.setTransform(-48.9,8.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,12.7,217,116);
p.frameBounds = [rect, new cjs.Rectangle(4.3,12,219,151), new cjs.Rectangle(-14.1,13.9,256,117), new cjs.Rectangle(-50,13,319,143), new cjs.Rectangle(-51,14,319,141), new cjs.Rectangle(34.6,12.1,144,115), new cjs.Rectangle(-52.1,8,322,156), new cjs.Rectangle(-48.9,8.1,317,148)];


(lib.girl1_socks = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.girl1_socks01();
	this.instance.setTransform(7.3,15);

	this.shape = new cjs.Shape();
	this.shape.graphics.bf(cjs.SpriteSheetUtils.extractFrame(ss["storage_atlas_25"],13), null, new cjs.Matrix2D(1,0,0,1,-187,-107.8)).s().p("AAHCUIgHgiQAAgQgGgIIgCgWIgBgRQABgfAQioIABgJIAAE7IgCgKg");
	this.shape.setTransform(194.3,122.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(7.3,15,188,163);
p.frameBounds = [rect, null];


(lib.girl1_shadows = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl1_shad0();
	this.instance.setTransform(-11.3,-3.6,0.72,0.72);

	this.instance_1 = new lib.girl1_shad1();
	this.instance_1.setTransform(-11.3,-4.6,0.72,0.72);

	this.instance_2 = new lib.girl1_shad2();
	this.instance_2.setTransform(-11.3,-4.6,0.72,0.72);

	this.instance_3 = new lib.girl1_shad3();
	this.instance_3.setTransform(-11.3,-4.6,0.72,0.72);

	this.instance_4 = new lib.girl1_shad4();
	this.instance_4.setTransform(-11.3,-4.6,0.72,0.72);

	this.instance_5 = new lib.girl1_shad5();
	this.instance_5.setTransform(-11.3,-4.6,0.72,0.72);

	this.instance_6 = new lib.girl1_shad6();
	this.instance_6.setTransform(-11.3,-4.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-11.3,-3.6,294.5,120.3);
p.frameBounds = [rect, rect=new cjs.Rectangle(-11.3,-4.6,294.5,120.3), rect, rect, rect, rect, rect];


(lib.girl1_sh = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.girl1_sh1();
	this.instance.setTransform(2.6,8);

	this.instance_1 = new lib.girl1_sh2();
	this.instance_1.setTransform(2.6,-1.1);

	this.instance_2 = new lib.girl1_sh3();
	this.instance_2.setTransform(6.8,33.1);

	this.instance_3 = new lib.girl1_sh4();
	this.instance_3.setTransform(5.8,27.1);

	this.instance_4 = new lib.girl1_sh5();
	this.instance_4.setTransform(7.8,28.9);

	this.instance_5 = new lib.girl1_sh6();
	this.instance_5.setTransform(6.8,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.6,8,182,81);
p.frameBounds = [rect, new cjs.Rectangle(2.6,-1.1,183,90), new cjs.Rectangle(6.8,33.1,176,56), new cjs.Rectangle(5.8,27.1,180,76), new cjs.Rectangle(7.8,28.9,176,60), new cjs.Rectangle(6.8,24,177,63), null];


(lib.girl1_scarf = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.girl1_scarf01();
	this.instance.setTransform(3.8,1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(3.8,1,142,205);
p.frameBounds = [rect, null];


(lib.girl1_rouges = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.girl1_rouge1();

	this.instance_1 = new lib.girl1_rouge2();
	this.instance_1.setTransform(-27,-58.4);

	this.instance_2 = new lib.girl1_rouge3();
	this.instance_2.setTransform(-20.9,-58.4);

	this.instance_3 = new lib.girl1_rouge4();
	this.instance_3.setTransform(-39.9,-58.4);

	this.instance_4 = new lib.girl1_rouge5();
	this.instance_4.setTransform(-39.9,-58.4);

	this.instance_5 = new lib.girl1_rouge6();
	this.instance_5.setTransform(-38.7,-58.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,269,50);
p.frameBounds = [rect, new cjs.Rectangle(-27,-58.4,322,130), new cjs.Rectangle(-20.9,-58.4,306,130), rect=new cjs.Rectangle(-39.9,-58.4,352,130), rect, new cjs.Rectangle(-38.7,-58.4,352,130), null];


(lib.girl1_lips = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl1_lips0();
	this.instance.setTransform(-0.2,0,0.72,0.72);

	this.instance_1 = new lib.girl1_lips1();
	this.instance_1.setTransform(-0.2,0,0.72,0.72);

	this.instance_2 = new lib.girl1_lips2();
	this.instance_2.setTransform(-0.2,0,0.72,0.72);

	this.instance_3 = new lib.girl1_lips3();
	this.instance_3.setTransform(-0.2,0,0.72,0.72);

	this.instance_4 = new lib.girl1_lips4();
	this.instance_4.setTransform(-0.2,0,0.72,0.72);

	this.instance_5 = new lib.girl1_lips5();
	this.instance_5.setTransform(-0.2,0,0.72,0.72);

	this.instance_6 = new lib.girl1_lips6();
	this.instance_6.setTransform(-0.2,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.2,0,42.5,36);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.girl1_lash = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl1_lash0();
	this.instance.setTransform(-16.6,-26.8,0.72,0.72);

	this.instance_1 = new lib.girl1_lash1();
	this.instance_1.setTransform(-16.6,-26.8,0.72,0.72);

	this.instance_2 = new lib.girl1_lash2();
	this.instance_2.setTransform(-16.6,-26.8,0.72,0.72);

	this.instance_3 = new lib.girl1_lash3();
	this.instance_3.setTransform(-16.6,-26.8,0.72,0.72);

	this.instance_4 = new lib.girl1_lash4();
	this.instance_4.setTransform(-16.6,-26.8,0.72,0.72);

	this.instance_5 = new lib.girl1_lash5();
	this.instance_5.setTransform(-16.6,-26.8,0.72,0.72);

	this.instance_6 = new lib.girl1_lash6();
	this.instance_6.setTransform(-16.6,-26.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-16.6,-26.8,313.2,129.6);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect];


(lib.girl1_jacketsb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.girl1_jacketb1();
	this.instance.setTransform(49.3,3.5);

	this.instance_1 = new lib.girl1_jacketb2();
	this.instance_1.setTransform(32.1,3.4);

	this.instance_2 = new lib.girl1_jacketb3();
	this.instance_2.setTransform(60.5,3);

	this.instance_3 = new lib.girl1_jacketb4();
	this.instance_3.setTransform(66.9,5);

	this.instance_4 = new lib.girl1_jacketb5();
	this.instance_4.setTransform(63,3.9);

	this.instance_5 = new lib.girl1_jacketb6();
	this.instance_5.setTransform(63.5,3);

	this.instance_6 = new lib.girl1_jacketb7();
	this.instance_6.setTransform(-2.6,3.9);

	this.instance_7 = new lib.girl1_jacketb8();
	this.instance_7.setTransform(58.6,4.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(49.3,3.5,117,190);
p.frameBounds = [rect, new cjs.Rectangle(32.1,3.4,158,252), new cjs.Rectangle(60.5,3,92,152), new cjs.Rectangle(66.9,5,89,142), new cjs.Rectangle(63,3.9,98,171), new cjs.Rectangle(63.5,3,92,142), new cjs.Rectangle(-2.6,3.9,217,219), new cjs.Rectangle(58.6,4.5,107,143), null];


(lib.girl1_jackets = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl1_jacket1();
	this.instance.setTransform(-51.9,5);

	this.instance_1 = new lib.girl1_jacket2();
	this.instance_1.setTransform(-52,4.9);

	this.instance_2 = new lib.girl1_jacket3();
	this.instance_2.setTransform(-54,5.4);

	this.instance_3 = new lib.girl1_jacket4();
	this.instance_3.setTransform(-55,5);

	this.instance_4 = new lib.girl1_jacket5();
	this.instance_4.setTransform(-54.2,5);

	this.instance_5 = new lib.girl1_jacket6();
	this.instance_5.setTransform(-52,3.9);

	this.instance_6 = new lib.girl1_jacket7();
	this.instance_6.setTransform(-61,4.7);

	this.instance_7 = new lib.girl1_jacket8();
	this.instance_7.setTransform(22.8,5.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.9,5,325,192);
p.frameBounds = [rect, new cjs.Rectangle(-52,4.9,323,301), new cjs.Rectangle(-54,5.4,328,198), new cjs.Rectangle(-55,5,327,156), new cjs.Rectangle(-54.2,5,327,173), new cjs.Rectangle(-52,3.9,323,155), new cjs.Rectangle(-61,4.7,343,209), new cjs.Rectangle(22.8,5.8,171,146), null];


(lib.girl1_hf = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl1_hf0();
	this.instance.setTransform(0.5,0,0.72,0.72);

	this.instance_1 = new lib.girl1_hf1();
	this.instance_1.setTransform(8.2,46.4,0.72,0.72);

	this.instance_2 = new lib.girl1_hf2();
	this.instance_2.setTransform(28.8,50.2,0.72,0.72);

	this.instance_3 = new lib.girl1_hf3();
	this.instance_3.setTransform(38.2,53.9,0.72,0.72);

	this.instance_4 = new lib.girl1_hf4();
	this.instance_4.setTransform(56.4,13,0.72,0.72);

	this.instance_5 = new lib.girl1_hf5();
	this.instance_5.setTransform(80,-28.5,0.72,0.72);

	this.instance_6 = new lib.girl1_hf6();
	this.instance_6.setTransform(31.9,57.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0,493.9,324);
p.frameBounds = [rect, new cjs.Rectangle(8.2,46.4,522,382.3), new cjs.Rectangle(28.8,50.2,469.5,427.7), new cjs.Rectangle(38.2,53.9,461.5,585.4), new cjs.Rectangle(56.4,13,404.7,401.1), new cjs.Rectangle(80,-28.5,352.1,460.1), new cjs.Rectangle(31.9,57.8,439.2,421.9)];


(lib.girl1_hb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.girl1_hb0();
	this.instance.setTransform(104.4,149.7,0.72,0.72);

	this.instance_1 = new lib.girl1_hb1();
	this.instance_1.setTransform(47.9,98.1,0.72,0.72,0,0,0.3);

	this.instance_2 = new lib.girl1_hb2();
	this.instance_2.setTransform(105.9,67.7,0.72,0.72);

	this.instance_3 = new lib.girl1_hb3();
	this.instance_3.setTransform(26.6,68.1,0.72,0.72);

	this.instance_4 = new lib.girl1_hb4();
	this.instance_4.setTransform(95.8,109.6,0.72,0.72);

	this.instance_5 = new lib.girl1_hb5();
	this.instance_5.setTransform(95,107.2,0.72,0.72);

	this.instance_6 = new lib.girl1_hb6();
	this.instance_6.setTransform(102.1,96.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(104.4,149.7,313.2,229.7);
p.frameBounds = [rect, new cjs.Rectangle(47.9,98.1,442.8,336), new cjs.Rectangle(105.9,67.7,336.3,404.7), new cjs.Rectangle(26.6,68.1,463,565.9), new cjs.Rectangle(95.8,109.6,337.7,295.9), new cjs.Rectangle(95,107.2,326.9,288.7), new cjs.Rectangle(102.1,96.6,326.2,362.8)];


(lib.girl1_hats = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl1_hat1();
	this.instance.setTransform(0,-0.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-0.8,326,190);
p.frameBounds = [rect, null];


(lib.girl1_glassess = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.girl1_glasses1();
	this.instance.setTransform(-1,0,0.813,0.813);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1,0,355.4,121.2);
p.frameBounds = [rect, null];


(lib.girl1_glasses = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.girl3_glasses1();
	this.instance.setTransform(-44.8,24.8,1.051,1.051);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-44.8,24.8,327,108.3);
p.frameBounds = [rect, null];


(lib.girl1_bots = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1 copy
	this.instance = new lib.girl1_bot1();
	this.instance.setTransform(4,121.2);

	this.instance_1 = new lib.girl1_bot2();
	this.instance_1.setTransform(4.8,121);

	this.instance_2 = new lib.girl1_bot3();
	this.instance_2.setTransform(5,120.1);

	this.instance_3 = new lib.girl1_bot4();
	this.instance_3.setTransform(-2.7,122);

	this.instance_4 = new lib.girl1_bot5();
	this.instance_4.setTransform(-14.7,120);

	this.instance_5 = new lib.girl1_bot6();
	this.instance_5.setTransform(6,121.2);

	this.instance_6 = new lib.girl1_bot7();
	this.instance_6.setTransform(-4,122);

	this.instance_7 = new lib.girl1_bot8();
	this.instance_7.setTransform(4,122);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(4,121.2,205,112);
p.frameBounds = [rect, new cjs.Rectangle(4.8,121,204,133), new cjs.Rectangle(5,120.1,203,233), new cjs.Rectangle(-2.7,122,226,157), new cjs.Rectangle(-14.7,120,246,148), new cjs.Rectangle(6,121.2,204,125), new cjs.Rectangle(-4,122,230,137), new cjs.Rectangle(4,122,206,250)];


(lib.girl1_bag = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AyoVuMAAAgrbIUNAUQApAnAFAmQABANgEAMQgGATgMAaQgZA1AAAKQAAAKAKAIIAIAEQAHAEAHAAQAJAAAKgEQAZgHAfgcQArgnAJgFQAJgGALgCQALgDAigDQAigBARgPQASgPAcgeIATgTIAVgUQAHgFAPgRILFcwIn+OGg");
	var mask_graphics_1 = new cjs.Graphics().p("AyoVuMAAAgrbIUNAUQApAnAFAmQABANgEAMQgGATgMAaQgZA1AAAKQAAAKAKAIIAIAEQAHAEAHAAQAJAAAKgEQAZgHAfgcQArgnAJgFQAJgGALgCQALgDAigDQAigBARgPQASgPAcgeIATgTIAVgUQAHgFAPgRILFcwIn+OGg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:61.9,y:134}).wait(1).to({graphics:mask_graphics_1,x:61.9,y:134}).wait(1).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1 copy
	this.instance = new lib.girl1_bag1();
	this.instance.setTransform(-1,0.7);

	this.instance_1 = new lib.girl1_bag2();
	this.instance_1.setTransform(16.7,-1.5);

	this.instance.mask = this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1,0.7,112,245);
p.frameBounds = [rect, new cjs.Rectangle(16.7,-1.5,87,213), null];


(lib.eyelashes_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_lash6();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_h2_6();
	this.instance.setTransform(-43,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_g6();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_lash5();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_h2_5();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_g5();
	this.instance.setTransform(-43,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_lash4();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_h2_4();
	this.instance.setTransform(-43,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_g4();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_lash3();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_h2_3();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_g3();
	this.instance.setTransform(-43,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_lash2();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_h2_2();
	this.instance.setTransform(-43,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_g2();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_g3_lash1();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_h2_1();
	this.instance.setTransform(-43.5,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyelashes_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_lash1_g1();
	this.instance.setTransform(-43,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzIlIAAxJIPnAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-55,100,110);
p.frameBounds = [rect];


(lib.eyebrows_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.eyebrows();
	this.instance.setTransform(0.5,0.2,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.2,254.9,21.6);
p.frameBounds = [rect];


(lib.check_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.body_pointer_img();
	this.instance.setTransform(-55,-55,0.916,0.916);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.body_check_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.blush_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_rouge_h1_6();
	this.instance.setTransform(-45.5,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.blush_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_rouge_h1_5();
	this.instance.setTransform(-45.5,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.blush_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_rouge_h1_4();
	this.instance.setTransform(-45.5,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.blush_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_rouge_h1_3();
	this.instance.setTransform(-45,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.blush_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_rouge_h1_2();
	this.instance.setTransform(-50.5,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.5,-50,101,100);
p.frameBounds = [rect];


(lib.blush_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ico_rouge_h1_1();
	this.instance.setTransform(-48,-43);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzH0IAAvnIPnAAIAAPng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.animation_rubbing_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_rubbing_2_img();
	this.instance.setTransform(-40,-50);

	this.instance_1 = new lib.animation_rubbing_3_img();
	this.instance_1.setTransform(-40,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},5).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_rubbing_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.animation_rubbing_1_img();
	this.instance.setTransform(-90,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-50,180,100);
p.frameBounds = [rect];


(lib.accessory_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_bag3();
	this.instance.setTransform(8,-69.7,0.78,0.78,33.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AonE9IAXjbIN/r9IC5C0IlmNnIlQEcg");
	this.shape.setTransform(-1.8,5.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61.2,-69.7,122.5,141.7);
p.frameBounds = [rect];


(lib.accessory_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_bag2();
	this.instance.setTransform(-33.5,-68.8,0.593,0.593);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Al5KrIAAtMID3pHIEEgBIDpJ2IAPLZIh1B4IoNAMg");
	this.shape.setTransform(0.3,1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-37.5,-73.6,75.8,149.3);
p.frameBounds = [rect];


(lib.accessory_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_bag2();
	this.instance.setTransform(-50,-116.2,0.758,0.758);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoyN0IAJmfIN46OICuABIA2BVMgI4AjMIj7BRg");
	this.shape.setTransform(1.3,0.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-120.7,112.8,242.1);
p.frameBounds = [rect];


(lib.accessory_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_bag2();
	this.instance.setTransform(-32.5,-79.5,0.747,0.747);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlzL2IA/3UIDThtIHVDFIjWWCImPBQg");
	this.shape.setTransform(1.4,-0.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35.8,-85.1,74.5,169);
p.frameBounds = [rect];


(lib.accessory_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl3_bag1();
	this.instance.setTransform(-74.5,-39.2,0.723,0.723,0,-87.9,92.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("As9GZIBDomIWEkbICOCkIAmKtg");
	this.shape.setTransform(-1.9,0.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.9,-42.3,166,85.1);
p.frameBounds = [rect];


(lib.accessory_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl2_bag1();
	this.instance.setTransform(-46,-98.9,0.73,0.73);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnxPtIghsZIMWz5IDjAAIAsA6MgHKAgRg");
	this.shape.setTransform(2.4,2.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50.7,-103.5,106.4,212.4);
p.frameBounds = [rect];


(lib.accessory_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.girl1_bag1();
	this.instance.setTransform(-39,-85.3,0.696,0.696);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Am3MwIgZqrIFMxCIHzBUIBiYwIjvD3g");
	this.shape.setTransform(-0.2,1.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46.8,-94.1,93.2,191.7);
p.frameBounds = [rect];


(lib.curtain_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();
	this.instance.setTransform(-290,-290);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-290,-290,580,580);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.curtain_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-35,-35,0.583,0.583);

	this.instance_1 = new lib.sound_2_img();
	this.instance_1.setTransform(-35,-35,0.583,0.583);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, rect];


(lib.skip_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.skip_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-35,-35,0.583,0.583);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0000").ss(5,2,0,3).p("AAAAAIBQBQABQhPIhQBPAhPBQIBPhQIhPhP");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, null];


(lib.play_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.play_again_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_again_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.photo_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.next_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_2_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.more_games_9_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_8_2_img();
	this.instance.setTransform(-79.6,-79.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.6,-79.5,159.1,159.1);
p.frameBounds = [rect];


(lib.more_games_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_7_2_img();
	this.instance.setTransform(-51.1,-31.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51.1,-31.1,102.3,64.1);
p.frameBounds = [rect];


(lib.more_games_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_6_2_img();
	this.instance.setTransform(-25.2,-50.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25.2,-50.5,50.4,103);
p.frameBounds = [rect];


(lib.more_games_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_5_2_img();
	this.instance.setTransform(-19,-65.6,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19,-65.6,38.2,133.2);
p.frameBounds = [rect];


(lib.more_games_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_4_2_img();
	this.instance.setTransform(-24.4,-45.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-24.4,-45.1,49.7,94.3);
p.frameBounds = [rect];


(lib.more_games_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_3_2_img();
	this.instance.setTransform(-23,-42.8,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-23,-42.8,45.4,83.5);
p.frameBounds = [rect];


(lib.more_games_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_2_2_img();
	this.instance.setTransform(1.5,-1.9,1.5,1.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,-1.9,150,157.5);
p.frameBounds = [rect];


(lib.more_games_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_1_2_img();
	this.instance.setTransform(1,6.8,1.5,1.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,6.8,150,150);
p.frameBounds = [rect];


(lib.logo_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.logo_2_img();
	this.instance.setTransform(-75,-250);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-190,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect];


(lib.instruction_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-35,-35,0.584,0.584);

	this.instance_1 = new lib.full_screen_2_img();
	this.instance_1.setTransform(-35,-35,0.584,0.584);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, rect];


(lib.free_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_img();
	this.instance.setTransform(0,0,0.893,0.893);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,200,71.5);
p.frameBounds = [rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-100,-42,0.769,0.769);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.81,scaleY:0.81,x:-105,y:-44},0).wait(1).to({scaleX:0.77,scaleY:0.77,x:-100,y:-42},0).wait(1).to({scaleX:0.81,scaleY:0.81,x:-105,y:-44},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-42,200,84.6);
p.frameBounds = [rect, new cjs.Rectangle(-105,-44,210,88.9), new cjs.Rectangle(-100,-42,200,84.6), new cjs.Rectangle(-105,-44,210,88.9)];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,153,0,0.008)").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_img();
	this.instance.setTransform(-130,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect];


(lib.banner_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pic
	this.instance = new lib.banner_2_img();
	this.instance.setTransform(-210,-210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,420);
p.frameBounds = [rect];


(lib.banner_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pic
	this.instance = new lib.banner_1_img();
	this.instance.setTransform(-210,-210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,420);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// image_1
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({alpha:0},10).wait(70).to({alpha:1},10).wait(1));

	// image_2
	this.instance_1 = new lib.redirect_2_mc();
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(29).to({alpha:1},10).wait(30).to({alpha:0},10).wait(41));

	// image_3
	this.instance_2 = new lib.redirect_3_mc();
	this.instance_2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(69).to({alpha:1},10).wait(30).to({alpha:0},10).wait(1));

	// area
	this.instance_3 = new lib.redirect_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// shadow
	this.instance_4 = new lib.redirect_6_mc();
	this.instance_4.setTransform(5,5);
	this.instance_4.alpha = 0.199;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-120,325,245);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.play_redirect_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_redirect_mc();
	this.instance.setTransform(0,0,0.778,0.778);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.83,scaleY:0.83},0).wait(1).to({scaleX:0.78,scaleY:0.78,alpha:0.801},0).wait(1).to({scaleX:0.83,scaleY:0.83,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect, new cjs.Rectangle(-75,-75,150,150), new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-75,-75,150,150)];


(lib.cancel_redirect_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cancel_redirect_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.88,scaleY:0.88},0).wait(1).to({scaleX:0.83,scaleY:0.83,alpha:0.801},0).wait(1).to({scaleX:0.88,scaleY:0.88,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-50,200,100);
p.frameBounds = [rect, new cjs.Rectangle(-105,-52.5,210,105), new cjs.Rectangle(-100,-50,200,100), new cjs.Rectangle(-105,-52.5,210,105)];


(lib.preloader_33_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_32_mc();

	this.instance_1 = new lib.preloader_32_mc();

	this.instance_2 = new lib.preloader_32_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance,p:{x:0}}]},9).to({state:[{t:this.instance_1,p:{x:0}},{t:this.instance,p:{x:8}}]},10).to({state:[{t:this.instance_2},{t:this.instance_1,p:{x:8}},{t:this.instance,p:{x:16}}]},10).wait(11));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,5,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,13,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(-2.5,-2.5,21,5), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_31_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.instance = new lib.preloader_30_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// animation
	this.instance_1 = new lib.preloader_33_mc();
	this.instance_1.setTransform(62,6.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53,-9,106.1,18);
p.frameBounds = [rect];


(lib.preloader_29_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 15
	this.instance = new lib.preloader_5_tween("synched",0);
	this.instance.setTransform(10.8,0,0.011,0.011);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(74).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).wait(1));

	// Layer 14
	this.instance_1 = new lib.preloader_5_tween("synched",0);
	this.instance_1.setTransform(10.8,0,0.011,0.011);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(50).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(24));

	// Layer 13
	this.instance_2 = new lib.preloader_5_tween("synched",0);
	this.instance_2.setTransform(10.8,0,0.011,0.011);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(23).to({_off:false},0).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(51));

	// Layer 1
	this.instance_3 = new lib.preloader_5_tween("synched",0);
	this.instance_3.setTransform(10.8,0,0.011,0.011);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1.83,scaleY:1.83,x:17.9},89,cjs.Ease.get(-1)).to({alpha:0},11,cjs.Ease.get(1)).to({_off:true},1).wait(74));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(6.8,-4,8,8);
p.frameBounds = [rect, new cjs.Rectangle(6.8,-4,8.1,8.1), new cjs.Rectangle(6.5,-4.3,8.6,8.6), new cjs.Rectangle(6.1,-4.7,9.4,9.4), new cjs.Rectangle(5.5,-5.3,10.6,10.6), new cjs.Rectangle(4.8,-6,12.1,12.1), new cjs.Rectangle(3.9,-6.9,13.9,13.9), new cjs.Rectangle(2.9,-8,16,16), new cjs.Rectangle(1.6,-9.2,18.5,18.5), new cjs.Rectangle(0.2,-10.6,21.3,21.3), new cjs.Rectangle(-1.3,-12.2,24.4,24.4), new cjs.Rectangle(-3,-13.9,27.9,27.9), new cjs.Rectangle(-4.8,-15.8,31.7,31.7), new cjs.Rectangle(-6.9,-17.9,35.8,35.8), new cjs.Rectangle(-9.1,-20.1,40.2,40.2), new cjs.Rectangle(-11.5,-22.5,45,45), new cjs.Rectangle(-14,-25,50.1,50.1), new cjs.Rectangle(-16.7,-27.7,55.5,55.5), new cjs.Rectangle(-19.5,-30.6,61.3,61.3), new cjs.Rectangle(-22.6,-33.7,67.4,67.4), new cjs.Rectangle(-25.7,-36.9,73.8,73.8), new cjs.Rectangle(-29,-40.2,80.5,80.5), new cjs.Rectangle(-32.5,-43.8,87.6,87.6), new cjs.Rectangle(-36.2,-47.5,95,95), new cjs.Rectangle(-40.1,-51.4,102.8,102.8), new cjs.Rectangle(-44,-55.4,110.8,110.8), new cjs.Rectangle(-48.2,-59.6,119.2,119.2), new cjs.Rectangle(-52.5,-63.9,127.9,127.9), new cjs.Rectangle(-57,-68.5,137,137), new cjs.Rectangle(-61.6,-73.1,146.3,146.3), new cjs.Rectangle(-66.3,-78,156,156), new cjs.Rectangle(-71.4,-83,166.1,166.1), new cjs.Rectangle(-76.5,-88.2,176.5,176.5), new cjs.Rectangle(-81.8,-93.6,187.2,187.2), new cjs.Rectangle(-87.2,-99.1,198.2,198.2), new cjs.Rectangle(-92.8,-104.7,209.5,209.5), new cjs.Rectangle(-98.6,-110.6,221.2,221.2), new cjs.Rectangle(-104.5,-116.6,233.2,233.2), new cjs.Rectangle(-110.7,-122.8,245.6,245.6), new cjs.Rectangle(-116.9,-129.1,258.2,258.2), new cjs.Rectangle(-123.3,-135.6,271.2,271.2), new cjs.Rectangle(-130,-142.3,284.6,284.6), new cjs.Rectangle(-136.7,-149.1,298.2,298.2), new cjs.Rectangle(-143.6,-156.1,312.2,312.2), new cjs.Rectangle(-150.7,-163.2,326.5,326.5), new cjs.Rectangle(-157.9,-170.5,341.1,341.1), new cjs.Rectangle(-165.3,-178,356.1,356.1), new cjs.Rectangle(-172.8,-185.7,371.4,371.4), new cjs.Rectangle(-180.6,-193.5,387.1,387.1), new cjs.Rectangle(-188.5,-201.5,403,403), new cjs.Rectangle(-196.6,-209.6,419.3,419.3), new cjs.Rectangle(-204.8,-217.9,435.9,435.9), new cjs.Rectangle(-213.2,-226.4,452.9,452.9), new cjs.Rectangle(-221.7,-235,470.1,470.1), new cjs.Rectangle(-230.4,-243.8,487.7,487.7), new cjs.Rectangle(-239.3,-252.8,505.7,505.7), new cjs.Rectangle(-248.3,-261.9,523.9,523.9), new cjs.Rectangle(-257.5,-271.2,542.5,542.5), new cjs.Rectangle(-266.8,-280.7,561.4,561.4), new cjs.Rectangle(-276.4,-290.3,580.7,580.7), new cjs.Rectangle(-286.1,-300.1,600.3,600.3), new cjs.Rectangle(-295.9,-310.1,620.2,620.2), new cjs.Rectangle(-305.9,-320.2,640.4,640.4), new cjs.Rectangle(-316.1,-330.5,661,661), new cjs.Rectangle(-326.4,-340.9,681.9,681.9), new cjs.Rectangle(-336.9,-351.5,703.1,703.1), new cjs.Rectangle(-347.6,-362.3,724.7,724.7), new cjs.Rectangle(-358.5,-373.3,746.6,746.6), new cjs.Rectangle(-369.4,-384.3,768.7,768.7), new cjs.Rectangle(-380.6,-395.6,791.3,791.3), new cjs.Rectangle(-391.9,-407.1,814.2,814.2), new cjs.Rectangle(-403.4,-418.7,837.4,837.4), new cjs.Rectangle(-414.9,-430.4,860.9,860.9), new cjs.Rectangle(-426.7,-442.3,884.7,884.7), new cjs.Rectangle(-438.7,-454.4,908.9,908.9), new cjs.Rectangle(-450.8,-466.7,933.5,933.5), new cjs.Rectangle(-463.1,-479.1,958.3,958.3), new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-438.7,-454.4,908.9,908.9), new cjs.Rectangle(-450.8,-466.7,933.5,933.5), new cjs.Rectangle(-463.1,-479.1,958.3,958.3), new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-475.6,-491.7,983.5,983.5), new cjs.Rectangle(-488.2,-504.5,1009,1009), new cjs.Rectangle(-500.9,-517.4,1034.8,1034.8), new cjs.Rectangle(-513.9,-530.5,1061,1061), new cjs.Rectangle(-527,-543.7,1087.4,1087.4), new cjs.Rectangle(-540.2,-557.1,1114.2,1114.2), new cjs.Rectangle(-553.6,-570.7,1141.4,1141.4), new cjs.Rectangle(-567.3,-584.4,1168.9,1168.9), new cjs.Rectangle(-581,-598.3,1196.7,1196.7), new cjs.Rectangle(-594.9,-612.4,1224.8,1224.8), new cjs.Rectangle(-609,-626.6,1253.3,1253.3), new cjs.Rectangle(-623.2,-641,1282.1,1282.1), rect=new cjs.Rectangle(-637.7,-655.6,1311.2,1311.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_28_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_27_mc();
	this.instance.setTransform(11.5,11.5,1,1,0,0,0,11.5,11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.39,scaleY:0.39},19).to({alpha:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,23,23);
p.frameBounds = [rect, new cjs.Rectangle(0.4,0.4,22.3,22.3), new cjs.Rectangle(0.8,0.8,21.6,21.6), new cjs.Rectangle(1.2,1.2,20.8,20.8), new cjs.Rectangle(1.5,1.5,20.1,20.1), new cjs.Rectangle(1.9,1.9,19.3,19.3), new cjs.Rectangle(2.3,2.3,18.6,18.6), new cjs.Rectangle(2.6,2.6,17.8,17.8), new cjs.Rectangle(3,3,17.1,17.1), new cjs.Rectangle(3.4,3.4,16.3,16.3), new cjs.Rectangle(3.7,3.7,15.7,15.7), new cjs.Rectangle(4.1,4.1,14.9,14.9), new cjs.Rectangle(4.5,4.5,14.2,14.2), new cjs.Rectangle(4.8,4.8,13.4,13.4), new cjs.Rectangle(5.2,5.2,12.7,12.7), new cjs.Rectangle(5.6,5.6,12,12), new cjs.Rectangle(5.9,5.9,11.2,11.2), new cjs.Rectangle(6.3,6.3,10.5,10.5), new cjs.Rectangle(6.7,6.7,9.7,9.7), rect=new cjs.Rectangle(7,7,9,9), rect, rect, rect, rect, rect];


(lib.preloader_26_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_25_mc();
	this.instance.setTransform(18,18,1,1,0,0,0,18,18);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regX:18.6,regY:19.1,rotation:174,x:17.3,y:17,alpha:0},24).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36,36);
p.frameBounds = [rect, new cjs.Rectangle(0.2,0.2,35.7,35.7), new cjs.Rectangle(0.6,0.6,34.9,34.9), new cjs.Rectangle(1.3,1.3,33.5,33.5), new cjs.Rectangle(2.2,2.3,31.5,31.5), new cjs.Rectangle(3.4,3.4,29.1,29.1), new cjs.Rectangle(4.8,4.8,26.1,26.1), new cjs.Rectangle(3.9,3.9,27.8,27.8), new cjs.Rectangle(2.5,2.5,30.5,30.5), new cjs.Rectangle(1.4,1.5,32.7,32.7), new cjs.Rectangle(0.5,0.6,34.3,34.3), new cjs.Rectangle(0,0,35.4,35.4), rect=new cjs.Rectangle(-0.4,-0.4,35.9,35.9), rect, new cjs.Rectangle(-0.1,-0.2,35.3,35.3), new cjs.Rectangle(0.4,0.4,34.1,34.1), new cjs.Rectangle(1.3,1.2,32.4,32.3), new cjs.Rectangle(2.4,2.3,30.1,30.1), new cjs.Rectangle(3.8,3.6,27.4,27.4), new cjs.Rectangle(4.1,3.9,26.6,26.6), new cjs.Rectangle(2.7,2.4,29.4,29.4), new cjs.Rectangle(1.4,1.3,31.8,31.8), new cjs.Rectangle(0.5,0.3,33.7,33.7), new cjs.Rectangle(-0.2,-0.5,35,35), new cjs.Rectangle(-1.7,-1.8,39.6,39.6)];


(lib.preloader_22_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_23_mc();
	this.instance.setTransform(1.6,2.6,0.235,0.235,0,0,0,4.3,4.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({regX:4.2,scaleX:0.87,scaleY:0.87,rotation:157.5,x:2.3,y:3.3,alpha:0.607},0).wait(1).to({scaleX:1.32,scaleY:1.32,rotation:270,x:2.8,y:3.9,alpha:0.326},0).wait(1).to({scaleX:1.59,scaleY:1.59,rotation:337.5,x:3,y:4.2,alpha:0.158},0).wait(1).to({regX:4.3,scaleX:1.68,scaleY:1.68,rotation:360,x:3.2,y:4.4,alpha:0.102},0).wait(1).to({regX:4.2,scaleX:1.05,scaleY:1.05,x:2.8,y:4.1,alpha:0.079},0).wait(1).to({scaleX:0.6,scaleY:0.6,x:2.6,y:3.8,alpha:0.063},0).wait(1).to({scaleX:0.33,scaleY:0.33,x:2.5,y:3.7,alpha:0.054},0).wait(1).to({regX:4.3,scaleX:0.24,scaleY:0.24,y:3.6,alpha:0.051},0).wait(17));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.6,1.6,2,2);
p.frameBounds = [rect, new cjs.Rectangle(-1.5,-0.5,7.4,7.5), new cjs.Rectangle(-2.8,-1.8,11.2,11.3), new cjs.Rectangle(-3.7,-2.6,13.6,13.6), new cjs.Rectangle(-4.1,-2.9,14.3,14.3), new cjs.Rectangle(-1.6,-0.5,8.9,9), new cjs.Rectangle(0.2,1.2,5.1,5.1), new cjs.Rectangle(1.3,2.3,2.8,2.8), rect=new cjs.Rectangle(1.5,2.6,2,2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_19_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(976,300,0.96,1,0,0,0,25,300);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(880,300,0.96,1,0,0,0,25,300);

	this.instance_2 = new lib.preloader_18_mc();
	this.instance_2.setTransform(784,300,0.96,1,0,0,0,25,300);

	this.instance_3 = new lib.preloader_18_mc();
	this.instance_3.setTransform(688,300,0.96,1,0,0,0,25,300);

	this.instance_4 = new lib.preloader_18_mc();
	this.instance_4.setTransform(592,300,0.96,1,0,0,0,25,300);

	this.instance_5 = new lib.preloader_18_mc();
	this.instance_5.setTransform(496,300,0.96,1,0,0,0,25,300);

	this.instance_6 = new lib.preloader_18_mc();
	this.instance_6.setTransform(400,300,0.96,1,0,0,0,25,300);

	this.instance_7 = new lib.preloader_18_mc();
	this.instance_7.setTransform(304,300,0.96,1,0,0,0,25,300);

	this.instance_8 = new lib.preloader_18_mc();
	this.instance_8.setTransform(208,300,0.96,1,0,0,0,25,300);

	this.instance_9 = new lib.preloader_18_mc();
	this.instance_9.setTransform(112,300,0.96,1,0,0,0,25,300);

	this.instance_10 = new lib.preloader_18_mc();
	this.instance_10.setTransform(16,300,0.96,1,0,0,0,25,300);

	this.instance_11 = new lib.preloader_18_mc();
	this.instance_11.setTransform(-80,300,0.96,1,0,0,0,25,300);

	this.instance_12 = new lib.preloader_18_mc();
	this.instance_12.setTransform(-176,300,0.96,1,0,0,0,25,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_19_mc();
	this.instance.setTransform(25,300,1,1,0,0,0,25,300);
	this.instance.alpha = 0.25;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.preloader_16_mc();
	this.instance_1.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AnzkrIPnAAQApABAmAKQAmALAiATQAhAUAcAbQAbAcAUAhQATAiALAmQAKAmABAoIAAAAQgBApgKAmQgLAmgTAiQgUAhgbAcQgcAbghAUQgiATgmALQgmAKgpABIvnAAQg+gBg2gXQg3gXgpgpQgpgpgXg3QgXg2gBg+IAAAAQABgoAKgmQALgmATgiQAUghAbgcQAcgbAhgUQAigTAmgLQAmgKApgBg");

	// animation
	this.instance = new lib.preloader_15_mc();
	this.instance.setTransform(-200,0,1,1,45);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:200},29).wait(71));

	// graph
	this.instance_1 = new lib.preloader_11_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// graph
	this.instance_2 = new lib.preloader_9_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// shadow
	this.instance_3 = new lib.preloader_14_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-40,180,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.instance = new lib.preloader_31_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},98).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAUCWIgUgVIgSAVI0zAAQg+AAgsgsQgsgsAAg+QAAg9AsgsQAsgsA+AAIUzAAIASAVIATgVIUzAAQA+AAAsAsQAsAsAAA9QAAA+gsAsQgsAsg+AAg");

	// shadow
	this.instance_1 = new lib.preloader_6_mc();
	this.instance_1.setTransform(0,0,1,1,0,0,0,150,15);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// band
	this.instance_2 = new lib.preloader_5_mc();
	this.instance_2.setTransform(-300,0,1,1,0,0,0,150,15);

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:0},99).wait(1));

	// bg
	this.instance_3 = new lib.preloader_4_mc();
	this.instance_3.setTransform(-4,-4,1,1,0,0,0,146,11);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

	// bg
	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(0,0,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// bg
	this.instance_5 = new lib.preloader_7_mc();
	this.instance_5.setTransform(0,0,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-25,320,50);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.top_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top8();
	this.instance.setTransform(-0.7,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqSLTIi2orILvuDIEZAAIKIQBIkTG2g");
	this.shape.setTransform(1.7,67.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.2,-5.5,169.1,146.5);
p.frameBounds = [rect];


(lib.top_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top8();
	this.instance.setTransform(-1.4,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A1SmVICZi4ISWiMIUeE1IBYDoIsKOTI09ADg");
	this.shape.setTransform(1.9,66.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-134.4,-6.1,272.7,146);
p.frameBounds = [rect];


(lib.top_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top8();
	this.instance.setTransform(-1.2,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AurLTIj2lbIPuyAIHPgDIOGU+Ij2DZg");
	this.shape.setTransform(-4.7,73);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-123.3,-5,237.3,156.1);
p.frameBounds = [rect];


(lib.top_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top7();
	this.instance.setTransform(-1.1,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap6K5IgHrNIHRqlIGogCIGKL2IgeKBg");
	this.shape.setTransform(0.3,65.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.9,-4.2,128.5,140.1);
p.frameBounds = [rect];


(lib.top_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top7();
	this.instance.setTransform(-1.3,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtEBaICblVIH9mNIFwgFIIxHMIBQGfIjqGtIzcADg");
	this.shape.setTransform(-3.9,62.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.6,-2.9,167.5,130.8);
p.frameBounds = [rect];


(lib.top_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top7();
	this.instance.setTransform(-1,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AyvFxIPsyUIH6gBIN5VbIkPDnI89AHg");
	this.shape.setTransform(-2.4,77.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-122.4,-3.3,240.1,161.2);
p.frameBounds = [rect];


(lib.top_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top6();
	this.instance.setTransform(-1.6,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao7KsIjxnFIIwubII8gCIHtPDIjEGqg");
	this.shape.setTransform(-2.3,64.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.1,-5.3,163.2,139.2);
p.frameBounds = [rect];


(lib.top_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top6();
	this.instance.setTransform(-1.1,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqLKcIqzvfIDJjyIRwhyITNFSIB3DZItHMkg");
	this.shape.setTransform(2.7,64.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.6,-3.8,269.7,136.2);
p.frameBounds = [rect];


(lib.top_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top6();
	this.instance.setTransform(-1.4,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoqJ7IgppcIHZqiIExABIGdK1IheJRg");
	this.shape.setTransform(-3.7,61.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.4,-2.9,119.4,128.9);
p.frameBounds = [rect];


(lib.top_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top5();
	this.instance.setTransform(-0.8,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao2KeIl4lgIKNvpILaALIH2QeImWEug");
	this.shape.setTransform(-5.9,65.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100.2,-2.8,188.8,136.9);
p.frameBounds = [rect];


(lib.top_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top5();
	this.instance.setTransform(-1.4,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqyKTIqivyIDijWIRdhpITrEYIB/D9ItjMog");
	this.shape.setTransform(1.8,63.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-134.7,-3.9,273.1,134.3);
p.frameBounds = [rect];


(lib.top_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top5();
	this.instance.setTransform(-0.9,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvRLCIjQkuIOox/IKCACIMaVVIisCAg");
	this.shape.setTransform(-4.3,70.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-123,-4.4,237.4,149.7);
p.frameBounds = [rect];


(lib.top_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top4();
	this.instance.setTransform(-1.6,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An3HHIkhmXIGen8IO+gDIDVIYIijGHg");
	this.shape.setTransform(-6.1,44.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85.5,-2.3,158.8,92.9);
p.frameBounds = [rect];


(lib.top_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top4();
	this.instance.setTransform(-1.3,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqyK8IqGw9ICrjAIS2h6ISpEFIBnDjIsdOPg");
	this.shape.setTransform(1,68.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-133.8,-1.2,268.6,140.1);
p.frameBounds = [rect];


(lib.top_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top4();
	this.instance.setTransform(-0.9,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AwfKuIiHi8IRAzyIF6AAIOTV9IjNCEg");
	this.shape.setTransform(-5.9,69.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.9,-7.5,238.2,153.9);
p.frameBounds = [rect];


(lib.top_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top3();
	this.instance.setTransform(-1.4,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AptKsIgsqzIIqqkIEmAAIHiMOIhNJJg");
	this.shape.setTransform(-1.6,63.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.2,-5,133.2,137);
p.frameBounds = [rect];


(lib.top_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top3();
	this.instance.setTransform(-1,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqWKTIBkqlIHJqNIEagCIGSLMIBUJ3g");
	this.shape.setTransform(-1.2,63.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.5,-3.8,132.6,134.8);
p.frameBounds = [rect];


(lib.top_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top3();
	this.instance.setTransform(-0.9,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AugDcIKhuHII5AAIJnPuIlrFkIyqAFg");
	this.shape.setTransform(3,62.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-5.5,186,136.9);
p.frameBounds = [rect];


(lib.top_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top2();
	this.instance.setTransform(-1.3,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDKLIh4iLIPxzzIF0ADIKSXkg");
	this.shape.setTransform(-10.8,69.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-113.8,-5.7,205.7,152.2);
p.frameBounds = [rect];


(lib.top_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top2();
	this.instance.setTransform(-1.2,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqHKMIjjpEICYk9IIUmaIGegCII4HQIBTGZIkvG6g");
	this.shape.setTransform(-1.3,61.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-88.7,-4.5,175,131.8);
p.frameBounds = [rect];


(lib.top_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top2();
	this.instance.setTransform(-1.7,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsggOIK+sSIGgAAIHjNfIihLOI0AAUg");
	this.shape.setTransform(-2.2,77.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-82.4,-3,160.3,160.4);
p.frameBounds = [rect];


(lib.top_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_top1();
	this.instance.setTransform(-1.1,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao0KWIj1nqIHetLILTgHIGiOxIjWGcg");
	this.shape.setTransform(-2.6,63.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.6,-4.4,163.1,135.9);
p.frameBounds = [rect];


(lib.top_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_top1();
	this.instance.setTransform(-1.5,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqKKDIh1nHICambIIPmzIEbAAIH2HnIBFHPIiRFvg");
	this.shape.setTransform(-4.9,59.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.7,-6.2,153.6,132);
p.frameBounds = [rect];


(lib.top_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_top1();
	this.instance.setTransform(-1.5,62.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsECMIHqseIIhAAIH+NQIkxHPIvaAGg");
	this.shape.setTransform(-1.7,61.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.1,-4.5,155.1,132);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.title_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({alpha:0.5},5).to({alpha:1},5).to({alpha:0.5},5).to({alpha:1},5).wait(31));

	// graph
	this.instance_1 = new lib.title_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-140,380,280);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.stockings_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.shadows_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.scarf_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();
	this.instance.cache(-57,-57,114,114);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.14,scaleY:1.14,x:10},9).to({scaleX:1,scaleY:1,x:0},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-54.7,-55.8,111.7,111.7), new cjs.Rectangle(-54.4,-56.7,113.5,113.5), new cjs.Rectangle(-54.2,-57.6,115.2,115.2), new cjs.Rectangle(-54,-58.4,117,117), new cjs.Rectangle(-53.7,-59.3,118.7,118.7), new cjs.Rectangle(-53.5,-60.2,120.5,120.5), new cjs.Rectangle(-53.3,-61.1,122.2,122.2), new cjs.Rectangle(-53,-61.9,124,124), new cjs.Rectangle(-52.8,-62.8,125.7,125.7), new cjs.Rectangle(-52.9,-62.3,124.7,124.7), new cjs.Rectangle(-53.1,-61.8,123.6,123.6), new cjs.Rectangle(-53.3,-61.2,122.6,122.6), new cjs.Rectangle(-53.4,-60.7,121.5,121.5), new cjs.Rectangle(-53.5,-60.2,120.5,120.5), new cjs.Rectangle(-53.7,-59.7,119.4,119.4), new cjs.Rectangle(-53.8,-59.1,118.4,118.4), new cjs.Rectangle(-54,-58.6,117.3,117.3), new cjs.Rectangle(-54.2,-58.1,116.3,116.3), new cjs.Rectangle(-54.3,-57.6,115.2,115.2), new cjs.Rectangle(-54.4,-57,114.2,114.2), new cjs.Rectangle(-54.6,-56.5,113.1,113.1), new cjs.Rectangle(-54.7,-56,112.1,112.1), new cjs.Rectangle(-54.9,-55.5,111,111), new cjs.Rectangle(-55,-55,110,110)];


(lib.phone_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.lips_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.jacket_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket8();
	this.instance.setTransform(-3.3,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApFL2IlcmeIMvxVIJYACIG8UUIiaDlg");
	this.shape.setTransform(-11.6,73.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-104.5,-3.4,188.1,153.4);
p.frameBounds = [rect];


(lib.jacket_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket8();
	this.instance.setTransform(-3.2,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApoJ/IpIt7IDvkJIOWh/IQ8DtICgF7IqqKhg");
	this.shape.setTransform(0.4,60.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-119.7,-3.9,240.4,129.1);
p.frameBounds = [rect];


(lib.jacket_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket8();
	this.instance.setTransform(-3.4,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AopKdIg+sQIIIonID+gCIHJIrIhiMOg");
	this.shape.setTransform(-2,63.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.6,-3.4,123.3,133.9);
p.frameBounds = [rect];


(lib.jacket_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket7();
	this.instance.setTransform(-3.8,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApAOTIl1ruILGw3INIgDIFcUuIlIH9g");
	this.shape.setTransform(-11.8,89.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-106.8,-2.3,190,183.7);
p.frameBounds = [rect];


(lib.jacket_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket7();
	this.instance.setTransform(-3,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArjMbImyzrICpjIIPjiXIQjEPIB8D8IozRUg");
	this.shape.setTransform(0.6,75.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-116.8,-6.6,234.9,163.4);
p.frameBounds = [rect];


(lib.jacket_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket7();
	this.instance.setTransform(-3.4,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxACmIO7wrIHSAAIL0T0Il7IUI2yADg");
	this.shape.setTransform(-7.1,85.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-116,-4.5,218,180.5);
p.frameBounds = [rect];


(lib.jacket_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket6();
	this.instance.setTransform(-3.3,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApKLcIhzjFID70MIPMAAIC0VdIiFCOg");
	this.shape.setTransform(-2,68.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.2,-7,140.5,151.8);
p.frameBounds = [rect];


(lib.jacket_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket6();
	this.instance.setTransform(-3.2,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvFMFIMd7OIIcAAIJSbxInACTIwEAPg");
	this.shape.setTransform(-7.7,92);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-104.3,-5,193.3,194.2);
p.frameBounds = [rect];


(lib.jacket_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket6();
	this.instance.setTransform(-3.8,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("As0KyIjdl6IOAv5IHTAAILQSsIilDXg");
	this.shape.setTransform(-4.5,64.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108.7,-6.5,208.5,141.3);
p.frameBounds = [rect];


(lib.jacket_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket5();
	this.instance.setTransform(-3.4,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AwpUPIDK4SILGwTIIXACIIcSsICQV/g");
	this.shape.setTransform(-7.5,125.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-4.4,231.7,260.7);
p.frameBounds = [rect];


(lib.jacket_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket5();
	this.instance.setTransform(-3.3,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("An4KkIqtvvICditIP+jJIRjFAIBNEEIp1M/g");
	this.shape.setTransform(0.5,63.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-118.5,-7.1,238.1,141.2);
p.frameBounds = [rect];


(lib.jacket_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket5();
	this.instance.setTransform(-3,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsJLqIkQoDINRvsIHMAAIMWSXIkcF0g");
	this.shape.setTransform(-1.9,72.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-106.9,-5,210.1,155);
p.frameBounds = [rect];


(lib.jacket_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket4();
	this.instance.setTransform(-3.8,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoIM4ImPpdILxxLILdAAIFhVKIlhGXg");
	this.shape.setTransform(-11.9,84.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-103.9,-3.5,184.1,176.3);
p.frameBounds = [rect];


(lib.jacket_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket4();
	this.instance.setTransform(-3.5,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApeK/IpAvOICrjaIQPjVIQtFZIBWDxIraMzg");
	this.shape.setTransform(-2.9,63.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-121.2,-7.3,236.9,140.8);
p.frameBounds = [rect];


(lib.jacket_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket4();
	this.instance.setTransform(-3.5,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AscJ/IjulBINbvmIGkABIMWRrIiYDlg");
	this.shape.setTransform(-2.1,64.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105.6,-3.4,207,136.2);
p.frameBounds = [rect];


(lib.jacket_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket3();
	this.instance.setTransform(-3.6,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap/N7IlFp+ILnyRIL4gCIGqVfIkjHOg");
	this.shape.setTransform(-7.2,88.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-103.7,-3.3,193.1,183.9);
p.frameBounds = [rect];


(lib.jacket_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket3();
	this.instance.setTransform(-4,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtfPiIlh43IEHkCIPDiLIQnEcICQEeImqWKg");
	this.shape.setTransform(-0.5,93);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-122.2,-6.5,243.5,199);
p.frameBounds = [rect];


(lib.jacket_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket3();
	this.instance.setTransform(-2.9,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ar4MiIkgpoIOPvhIGlAAIL9SIImTHHg");
	this.shape.setTransform(-3.1,77.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108,-3.5,209.8,161.7);
p.frameBounds = [rect];


(lib.jacket_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket2();
	this.instance.setTransform(-3.5,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqLL2IhurhIItsVIH9gCIHJNLIhxK6g");
	this.shape.setTransform(-2,73.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.3,-3.4,152.6,154.4);
p.frameBounds = [rect];


(lib.jacket_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket2();
	this.instance.setTransform(-3.9,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AyeqHIDPjUILridIGDAAINxEnICPERIpMW2I0RADg");
	this.shape.setTransform(-0.5,95.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-118.8,-6,236.6,203.5);
p.frameBounds = [rect];


(lib.jacket_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket2();
	this.instance.setTransform(-3.3,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArPRrIkb0JINEvTIFpABIMoRcIkiSGg");
	this.shape.setTransform(-4.4,107.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-104.7,-6.4,200.7,227.6);
p.frameBounds = [rect];


(lib.jacket_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_jacket1();
	this.instance.setTransform(-3.9,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AquKAIkPkCIL2xQILxAEIGUUqIhUB3g");
	this.shape.setTransform(-10.7,67.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-106.4,-4.8,191.6,144.8);
p.frameBounds = [rect];


(lib.jacket_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_jacket1();
	this.instance.setTransform(-3.9,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApeK/IpAvOICrjaIQPjVIQtFZIBWDxIraMzg");
	this.shape.setTransform(-2.9,63.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-121.2,-7.3,236.8,140.8);
p.frameBounds = [rect];


(lib.jacket_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_jacket1();
	this.instance.setTransform(-3.9,86.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqQMWIl8orINLwQII3AAIKXSzImtGYg");
	this.shape.setTransform(-5,76.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-108.7,-4,207.5,161.3);
p.frameBounds = [rect];


(lib.jacket_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.instance = new lib.hero1_main();
	this.instance.setTransform(361.4,356.3,0.517,0.517,0,0,0,102.9,288.4);

	this.instance_1 = new lib.hero2_main();
	this.instance_1.setTransform(385.6,448.9,0.517,0.517,0,0,0,369.4,277.1);

	this.instance_2 = new lib.hero3_main();
	this.instance_2.setTransform(768.6,348.7,0.517,0.517,0,0,0,102.9,288.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(7.5,148.7,618.5,415.6);
p.frameBounds = [rect];


(lib.hero3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// accessory
	this.accessory = new lib.girl3_bag();
	this.accessory.setTransform(-595.8,546.6,1,1,0,0,0,55,111.5);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// glasses
	this.glasses = new lib.girl1_glasses();
	this.glasses.setTransform(-402.4,194.3,1,1,0,0,0,125.2,71.5);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// fringe
	this.fringe = new lib.girl3_hf();
	this.fringe.setTransform(-410.8,94.1,1,1,0,0,0,190.6,126.4);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// eyelashes
	this.eyelashes = new lib.girl3_lash();
	this.eyelashes.setTransform(-409.3,187.5,1,1,0,0,0,132.1,32);

	this.timeline.addTween(cjs.Tween.get(this.eyelashes).wait(1));

	// lips
	this.lips = new lib.girl3_lips();
	this.lips.setTransform(-406.8,240.6,1,1,0,0,0,19.6,11.6);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// shadows
	this.shadows = new lib.girl3_shad();
	this.shadows.setTransform(-410.3,184.9,1,1,0,0,0,128.2,43.2);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// body
	this.instance = new lib.girl3_eyebrows_1();
	this.instance.setTransform(-407.5,142.7,1,1,0,0,0,82.4,4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// blush
	this.blush = new lib.girl3_rouges();
	this.blush.setTransform(-409.8,248.4,0.944,0.944,0,0,0,134.3,24.9);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance_1 = new lib.girl3_head();
	this.instance_1.setTransform(-573.5,5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// scarf
	this.scarf = new lib.girl3_scarf();
	this.scarf.setTransform(-367.1,435,1,1,0,0,0,89.5,151.7);

	this.timeline.addTween(cjs.Tween.get(this.scarf).wait(1));

	// jacket
	this.jacket = new lib.girl3_jacket();
	this.jacket.setTransform(-410.9,371.4,1,1,0,0,0,156.3,85.9);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// top
	this.top = new lib.girl3_top();
	this.top.setTransform(-400.6,353.9,1,1,0,0,0,123,77.6);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.girl3_bot();
	this.bottom.setTransform(-371.9,454.2,1,1,0,0,0,146.5,61.6);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.girl3_sh();
	this.shoes.setTransform(-402.7,633.2,1,1,0,0,0,139.9,43.6);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// stockings
	this.stockings = new lib.girl3_socks();
	this.stockings.setTransform(-403,618.1,1,1,0,0,0,137,205.8);

	this.timeline.addTween(cjs.Tween.get(this.stockings).wait(1));

	// body
	this.instance_2 = new lib.girl3_body();
	this.instance_2.setTransform(-600.9,264.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// jacketSecond
	this.jacketSecond = new lib.girl3_jacketb();
	this.jacketSecond.setTransform(-410.9,371.4,1,1,0,0,0,156.3,85.9);

	this.timeline.addTween(cjs.Tween.get(this.jacketSecond).wait(1));

	// hair
	this.hair = new lib.girl3_hb();
	this.hair.setTransform(-410.8,94.1,1,1,0,0,0,190.6,126.4);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

	// body
	this.instance_3 = new lib.shadow();
	this.instance_3.setTransform(-560.1,599.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-734.1,-30.4,517.5,732.3);
p.frameBounds = [rect];


(lib.hero2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// glasses
	this.glasses = new lib.girl2_glasses();
	this.glasses.setTransform(271.6,-12.8,1,1,0,0,0,192.1,81);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// fringe
	this.fringe = new lib.girl2_hfall();
	this.fringe.setTransform(230.5,-217.4,1,1,0,0,0,175.6,196.7);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// phone
	this.phone = new lib.girl2_hand();
	this.phone.setTransform(449.7,52.8,1,1,0,0,0,31.7,52.8);

	this.timeline.addTween(cjs.Tween.get(this.phone).wait(1));

	// accessory
	this.accessory = new lib.girl2_bag();
	this.accessory.setTransform(118,207.9,1,1,0,0,0,68,142.2);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// eyelashes
	this.eyelashes = new lib.girl2_lash();
	this.eyelashes.setTransform(230.1,-45.3,1,1,0,0,0,144,35);

	this.timeline.addTween(cjs.Tween.get(this.eyelashes).wait(1));

	// lips
	this.lips = new lib.girl2_lips();
	this.lips.setTransform(233,14,1,1,0,0,0,21.4,14.2);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// shadows
	this.shadows = new lib.girl2_shadows();
	this.shadows.setTransform(229.1,-48.3,1,1,0,0,0,139.8,47.1);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// blush
	this.blush = new lib.girl2_rouges();
	this.blush.setTransform(234.1,19.3,1.024,1.024,0,0,0,134.4,25.1);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance = new lib.girl2_eyebrows_1();
	this.instance.setTransform(233.7,-106.9,1,1,0,0,0,109.3,7.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.girl2_head();
	this.instance_1.setTransform(54.1,-244.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// jacket
	this.jacket = new lib.girl2_jacket();
	this.jacket.setTransform(231.2,126.6,1,1,0,0,0,190.3,99.5);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// top
	this.top = new lib.girl2_top();
	this.top.setTransform(240,132.6,1,1,0,0,0,123.5,61.4);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.girl2_bot();
	this.bottom.setTransform(227.7,222,1,1,0,0,0,108.2,57.3);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.girl2_sh();
	this.shoes.setTransform(232.5,426.4,1,1,0,0,0,100,47.7);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// stockings
	this.stockings = new lib.girl2_socks();
	this.stockings.setTransform(223,316.7,1,1,0,0,0,102,143);

	this.timeline.addTween(cjs.Tween.get(this.stockings).wait(1));

	// body
	this.instance_2 = new lib.girl2_body();
	this.instance_2.setTransform(-1,-2.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// jacketSecond
	this.jacketSecond = new lib.girl2_jacketb();
	this.jacketSecond.setTransform(231.2,126.6,1,1,0,0,0,190.3,99.5);

	this.timeline.addTween(cjs.Tween.get(this.jacketSecond).wait(1));

	// hair
	this.hair = new lib.girl2_hb();
	this.hair.setTransform(230.5,-217.4,1,1,0,0,0,175.6,196.7);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

	// body
	this.instance_3 = new lib.shadow();
	this.instance_3.setTransform(82.4,382.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1,-413.8,536,884.6);
p.frameBounds = [rect];


(lib.hero1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// headdress
	this.headdress = new lib.girl1_hats();
	this.headdress.setTransform(-363.6,4.8,1,1,0,0,0,185.5,98.2);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// accessory
	this.accessory = new lib.girl1_bag();
	this.accessory.setTransform(-515.8,549.2,1,1,0,0,0,56.8,127.3);

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// glasses
	this.glasses = new lib.girl1_glassess();
	this.glasses.setTransform(-324,191.9,1,1,0,0,0,179.1,63.9);

	this.timeline.addTween(cjs.Tween.get(this.glasses).wait(1));

	// fringe
	this.fringe = new lib.girl1_hf();
	this.fringe.setTransform(-335.6,45.5,1,1,0,0,0,247,158.8);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// lips
	this.lips = new lib.girl1_lips();
	this.lips.setTransform(-322.2,231.5,1,1,0,0,0,20.6,13.6);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// eyelashes
	this.eyelashes = new lib.girl1_lash();
	this.eyelashes.setTransform(-324.8,171.9,1,1,0,0,0,139.2,33.8);

	this.timeline.addTween(cjs.Tween.get(this.eyelashes).wait(1));

	// shadows
	this.shadows = new lib.girl1_shadows();
	this.shadows.setTransform(-325.9,169.1,1,1,0,0,0,135.1,45.6);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// blush
	this.blush = new lib.girl1_rouges();
	this.blush.setTransform(-324.1,234.8,1,1,0,0,0,134.4,25.1);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// body
	this.instance = new lib.eyebrows_1();
	this.instance.setTransform(-321.8,117.1,1,1,0,0,0,127.5,10.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.girl1_head();
	this.instance_1.setTransform(-496.6,-20.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// scarf
	this.scarf = new lib.girl1_scarf();
	this.scarf.setTransform(-315.1,354.7,1,1,0,0,0,69.5,85.9);

	this.timeline.addTween(cjs.Tween.get(this.scarf).wait(1));

	// jacket
	this.jacket = new lib.girl1_jackets();
	this.jacket.setTransform(-319.2,349.9,1,1,0,0,0,113.9,73.9);

	this.timeline.addTween(cjs.Tween.get(this.jacket).wait(1));

	// top
	this.top = new lib.girl1_tops();
	this.top.setTransform(-319.2,349.9,1,1,0,0,0,113.9,73.9);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.girl1_bots();
	this.bottom.setTransform(-319.2,349.9,1,1,0,0,0,113.9,73.9);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// shoes
	this.shoes = new lib.girl1_sh();
	this.shoes.setTransform(-312,644.7,1,1,0,0,0,101.6,46.5);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// stockings
	this.stockings = new lib.girl1_socks();
	this.stockings.setTransform(-334.8,586.8,1,1,0,0,0,90.5,85.5);

	this.timeline.addTween(cjs.Tween.get(this.stockings).wait(1));

	// body
	this.instance_2 = new lib.girl1_body();
	this.instance_2.setTransform(-529.1,249.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// jacketSecond
	this.jacketSecond = new lib.girl1_jacketsb();
	this.jacketSecond.setTransform(-319.2,349.9,1,1,0,0,0,113.9,73.9);

	this.timeline.addTween(cjs.Tween.get(this.jacketSecond).wait(1));

	// hair
	this.hair = new lib.girl1_hb();
	this.hair.setTransform(-342.9,45.9,1,1,0,0,0,247,158.8);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

	// body
	this.instance_3 = new lib.shadow();
	this.instance_3.setTransform(-476.6,603.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-630.1,-113.3,541.9,808.2);
p.frameBounds = [rect];


(lib.headdress_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.hair_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.glasses_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.eyelashes_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.check_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.check_0_mc();
	this.instance.setTransform(0,0,0.556,0.556);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,alpha:1},9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33.3,-33.3,66.7,66.7);
p.frameBounds = [rect, new cjs.Rectangle(-36.2,-36.2,72.6,72.6), new cjs.Rectangle(-39.2,-39.2,78.5,78.5), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-45.1,-45.1,90.4,90.4), new cjs.Rectangle(-48.1,-48.1,96.3,96.3), new cjs.Rectangle(-51.1,-51.1,102.2,102.2), new cjs.Rectangle(-54,-54,108.2,108.2), new cjs.Rectangle(-57,-57,114.1,114.1), new cjs.Rectangle(-60,-60,120,120)];


(lib.bottom_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom8();
	this.instance.setTransform(-3.6,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AteKYIE92IISDgHID9WeIsoBQg");
	this.shape.setTransform(2.8,71.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-83.5,-4.7,172.6,152);
p.frameBounds = [rect];


(lib.bottom_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom8();
	this.instance.setTransform(-3.8,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsuEsIDVrPIGvnfIFUAEIHcHNICpLkIkvJQg");
	this.shape.setTransform(0.3,82.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.2,-7.6,163.1,179.9);
p.frameBounds = [rect];


(lib.bottom_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom8();
	this.instance.setTransform(-4.2,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArAiWIFAukIMWACIErOXIguTTIzjAJg");
	this.shape.setTransform(-2.6,102.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73,-5.9,141,216.8);
p.frameBounds = [rect];


(lib.bottom_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom7();
	this.instance.setTransform(-3.5,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtMJJIF+0tIP/gCIEcU9IsnCQg");
	this.shape.setTransform(-3.5,70);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-88,-4.3,169.1,148.8);
p.frameBounds = [rect];


(lib.bottom_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom7();
	this.instance.setTransform(-4.8,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqpjrICDmJIEjlRIG8gFIGyGBIA/I4Ig4PDIyyAZg");
	this.shape.setTransform(1.1,90.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.3,-6.6,137.7,196.1);
p.frameBounds = [rect];


(lib.bottom_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom7();
	this.instance.setTransform(-3.7,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AjZLSIo1h6IFa0qIN3AAIFMUpIoyB8g");
	this.shape.setTransform(0.8,70.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.5,-1.5,156.7,144.8);
p.frameBounds = [rect];


(lib.bottom_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom6();
	this.instance.setTransform(-4.6,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsbG5IFYyKIP5gIIDlRqIxVFJg");
	this.shape.setTransform(-1.4,70.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81,-3,162.1,146.2);
p.frameBounds = [rect];


(lib.bottom_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom6();
	this.instance.setTransform(-4,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ar5J5IBfsBIH+nxIEEgDIH2HPICbJ3IhACzg");
	this.shape.setTransform(3.9,60.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.5,-3.1,152.6,127.5);
p.frameBounds = [rect];


(lib.bottom_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom6();
	this.instance.setTransform(-3.6,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqFLKIhDnSIFxvPIK5gCIFnOrIh8IIg");
	this.shape.setTransform(0.5,67.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.8,-5.8,142.6,146.1);
p.frameBounds = [rect];


(lib.bottom_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom5();
	this.instance.setTransform(-4.5,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsfH4IGfy+IQHAAICaTXIr8C2g");
	this.shape.setTransform(-4.9,67.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-3.5,160.2,142.3);
p.frameBounds = [rect];


(lib.bottom_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom5();
	this.instance.setTransform(-4.1,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqIKiIgLsLIHvo2IECgDIH7IWIA7Mug");
	this.shape.setTransform(0.6,62);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.6,-5.5,138.3,135);
p.frameBounds = [rect];


(lib.bottom_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom5();
	this.instance.setTransform(-4.4,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtBKfIGA2dINvADIGUVaItpCfg");
	this.shape.setTransform(-0.7,72.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.1,-4.5,167,153.4);
p.frameBounds = [rect];


(lib.bottom_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom4();
	this.instance.setTransform(-4.1,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArzKJIDT0iIRWADIC+Uwg");
	this.shape.setTransform(-3.1,61.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.8,-5.5,151.3,133.3);
p.frameBounds = [rect];


(lib.bottom_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom4();
	this.instance.setTransform(-4.4,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArLKZIAer8IJRo1IDgAAIJEIKIAEMng");
	this.shape.setTransform(-1.8,63.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73.4,-3,143.3,133);
p.frameBounds = [rect];


(lib.bottom_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom4();
	this.instance.setTransform(-4.4,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ar5F3IHUyZIJrgEIG0P/IgJI+I3ZAPg");
	this.shape.setTransform(-3,75.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-79.2,-5,153.2,161.4);
p.frameBounds = [rect];


(lib.bottom_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom3();
	this.instance.setTransform(-4.1,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmQtVINUAAIFEaoI4PADg");
	this.shape.setTransform(-0.1,82.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.7,-2.5,155.3,172.6);
p.frameBounds = [rect];


(lib.bottom_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom3();
	this.instance.setTransform(-4.5,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ar6JzICdrTIHDoXID5gCIHhG+IC7M1g");
	this.shape.setTransform(1.6,57.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.7,-6.2,152.6,127);
p.frameBounds = [rect];


(lib.bottom_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom3();
	this.instance.setTransform(-3.8,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Aq0gtIFgveIKnAAIFiOEIgsRtIzbAmg");
	this.shape.setTransform(-3.3,98.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.6,-5,138.7,207.3);
p.frameBounds = [rect];


(lib.bottom_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom2();
	this.instance.setTransform(-4.1,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArcJVIENzXIPcAAIDQUFg");
	this.shape.setTransform(-2.3,59.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.7,-5,146.8,131.2);
p.frameBounds = [rect];


(lib.bottom_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom2();
	this.instance.setTransform(-4.5,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArliiII7pRIGdgBIGpJiICTNKI5dA9g");
	this.shape.setTransform(-0.1,71);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-81.7,-4.7,163.2,151.5);
p.frameBounds = [rect];


(lib.bottom_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom2();
	this.instance.setTransform(-4.1,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApcLFIhZm0IFpvXIKYgCIFqOJIhlIIg");
	this.shape.setTransform(-1.1,69.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70.6,-1.8,139,142.7);
p.frameBounds = [rect];


(lib.bottom_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero3_bottom1();
	this.instance.setTransform(-3.9,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AriGaIEPwxIRHAAIBvRMIroDjg");
	this.shape.setTransform(-4.3,62.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-78.2,-4,147.9,132.9);
p.frameBounds = [rect];


(lib.bottom_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero2_bottom1();
	this.instance.setTransform(-4.3,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArSLFIAftEII6pIIDugBIJeKdIgQL0g");
	this.shape.setTransform(0.9,66);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71.4,-5.3,144.7,142.7);
p.frameBounds = [rect];


(lib.bottom_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hero1_bottom1();
	this.instance.setTransform(-4,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqUKsIgskBIE5xjIL8gFIFMOPIg6Hsg");
	this.shape.setTransform(-4,66.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.5,-4.1,141.1,140.5);
p.frameBounds = [rect];


(lib.body_check_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.body_check_1_mc();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.5,scaleY:0.5,alpha:0.121},0).to({scaleX:1,scaleY:1,alpha:1},8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-30,-30,60,60), new cjs.Rectangle(-33.7,-33.7,67.5,67.5), new cjs.Rectangle(-37.4,-37.4,75,75), new cjs.Rectangle(-41.2,-41.2,82.5,82.5), new cjs.Rectangle(-44.9,-44.9,90,90), new cjs.Rectangle(-48.7,-48.7,97.5,97.5), new cjs.Rectangle(-52.4,-52.4,105,105), new cjs.Rectangle(-56.2,-56.2,112.5,112.5), new cjs.Rectangle(-60,-60,120,120)];


(lib.blush_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.animation_rubbing_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_rubbing_2_mc();
	this.instance.setTransform(0,25,0.8,0.8,-45,0,0,0,62.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:45},19).to({rotation:-45},20).wait(1));

	// bg
	this.instance_1 = new lib.animation_rubbing_1_mc();
	this.instance_1.cache(-92,-52,184,104);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect, new cjs.Rectangle(-90,-64.1,180,114.1), new cjs.Rectangle(-90,-66.5,180,116.6), new cjs.Rectangle(-90,-68.5,180,118.5), new cjs.Rectangle(-90,-69.7,180,119.8), new cjs.Rectangle(-90,-70.3,180,120.3), new cjs.Rectangle(-90,-70.2,180,120.3), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-68.2,180,118.2), rect=new cjs.Rectangle(-90,-66.1,180,116.2), rect, new cjs.Rectangle(-90,-68.1,180,118.2), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-70.2,180,120.3), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-69.7,180,119.8), new cjs.Rectangle(-90,-68.5,180,118.6), new cjs.Rectangle(-90,-66.6,180,116.7), new cjs.Rectangle(-90,-64.1,180,114.2), new cjs.Rectangle(-90,-61.3,180,111.4), new cjs.Rectangle(-90,-63.9,180,114), new cjs.Rectangle(-90,-66.3,180,116.4), new cjs.Rectangle(-90,-68.2,180,118.3), new cjs.Rectangle(-90,-69.5,180,119.6), new cjs.Rectangle(-90,-70.2,180,120.2), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-69.8,180,119.9), new cjs.Rectangle(-90,-68.8,180,118.8), new cjs.Rectangle(-90,-67.1,180,117.2), new cjs.Rectangle(-90,-64.9,180,115), new cjs.Rectangle(-90,-67.1,180,117.1), new cjs.Rectangle(-90,-68.7,180,118.8), new cjs.Rectangle(-90,-69.8,180,119.9), new cjs.Rectangle(-90,-70.3,180,120.4), new cjs.Rectangle(-90,-70.3,180,120.3), new cjs.Rectangle(-90,-69.6,180,119.6), new cjs.Rectangle(-90,-68.3,180,118.3), new cjs.Rectangle(-90,-66.5,180,116.5), new cjs.Rectangle(-90,-64.1,180,114.2), new cjs.Rectangle(-90,-61.3,180,111.4)];


(lib.accessory_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0.1,0,0.571,0.571,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EhZJApRIgrgrIgsArIjPAAIAAuTMC7ehEOMAAABShg");
	mask.setTransform(600,345.9);

	// graph
	this.instance = new lib.curtain_3_mc();
	this.instance.setTransform(600,300,1,1,0,0,0,600,300);
	this.instance.cache(-2,-2,1204,604);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,81.7,1200,518.3);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("EhdvgpQIDPAAIAsArIAqgrMC25AAAIAAOUMi7eBENg");
	mask.setTransform(600,254.2);

	// graph
	this.instance = new lib.curtain_3_mc();
	this.instance.setTransform(600,300,1,1,0,0,0,600,300);
	this.instance.cache(-2,-2,1204,604);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,518.4);
p.frameBounds = [rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// decor
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600.1,299.7,0.333,0.333,0,0,0,0.1,-0.9);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({regX:-0.1,regY:-1,scaleX:1,scaleY:1,x:599.9,y:309,alpha:1},10).wait(10).to({regX:0.1,regY:-0.9,scaleX:0.33,scaleY:0.33,x:600.1,y:299.7,alpha:0.012},20).to({_off:true},1).wait(10));

	// decor
	this.instance_1 = new lib.curtain_5_mc();
	this.instance_1.setTransform(600,300);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(4).to({_off:false},0).to({alpha:1},10).wait(20).to({alpha:0.012},15).to({_off:true},1).wait(10));

	// curtain_1
	this.instance_2 = new lib.curtain_1_mc();
	this.instance_2.setTransform(0,-600);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({y:0},9).wait(26).to({y:-600},24).wait(1));

	// curtain_2
	this.instance_3 = new lib.curtain_2_mc();
	this.instance_3.setTransform(0,600);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({y:0},9).wait(26).to({y:600},24).wait(1));

	// bg
	this.instance_4 = new lib.curtain_3_mc();
	this.instance_4.setTransform(600,300,1,1,0,0,0,600,300);
	this.instance_4._off = true;
	this.instance_4.cache(-2,-2,1204,604);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(14).to({_off:false},0).to({_off:true},21).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-610,1200,1820);
p.frameBounds = [rect, new cjs.Rectangle(0,-533.3,1200,1666.7), new cjs.Rectangle(0,-466.6,1200,1533.3), new cjs.Rectangle(0,-400,1200,1400), new cjs.Rectangle(0,-333.3,1200,1266.7), new cjs.Rectangle(0,-266.6,1200,1133.3), new cjs.Rectangle(0,-200,1200,1000), new cjs.Rectangle(0,-133.3,1200,866.7), new cjs.Rectangle(0,-66.6,1200,733.3), rect=new cjs.Rectangle(0,-10,1200,620), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(0,-25,1200,650), new cjs.Rectangle(0,-50,1200,700), new cjs.Rectangle(0,-75,1200,750), new cjs.Rectangle(0,-100,1200,800), new cjs.Rectangle(0,-125,1200,850), new cjs.Rectangle(0,-150,1200,900), new cjs.Rectangle(0,-175,1200,950), new cjs.Rectangle(0,-200,1200,1000), new cjs.Rectangle(0,-225,1200,1050), new cjs.Rectangle(0,-250,1200,1100), new cjs.Rectangle(0,-275,1200,1150), new cjs.Rectangle(0,-300,1200,1200), new cjs.Rectangle(0,-325,1200,1250), new cjs.Rectangle(0,-350,1200,1300), new cjs.Rectangle(0,-375,1200,1350), new cjs.Rectangle(0,-400,1200,1400), new cjs.Rectangle(0,-425,1200,1450), new cjs.Rectangle(0,-450,1200,1500), new cjs.Rectangle(0,-475,1200,1550), new cjs.Rectangle(0,-500,1200,1600), new cjs.Rectangle(0,-525,1200,1650), new cjs.Rectangle(0,-550,1200,1700), new cjs.Rectangle(0,-575,1200,1750), new cjs.Rectangle(0,-610,1200,1820)];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_2_mc();
	this.instance.setTransform(0,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(-151.2,106.8,302.5,181.5), new cjs.Rectangle(-154.9,97.1,309.9,186), new cjs.Rectangle(-161.1,81.1,322.2,193.4), new cjs.Rectangle(-169.7,58.6,339.5,203.7), new cjs.Rectangle(-180.8,29.7,361.7,217.1), new cjs.Rectangle(-194.4,-5.5,388.9,233.4), new cjs.Rectangle(-210.4,-47.2,421,252.6), new cjs.Rectangle(-229,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.skip_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.skip_mc();
	this.instance.setTransform(0,0,0.962,0.961);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.6,250,115.3);
p.frameBounds = [rect, new cjs.Rectangle(-130,-60,260,120), new cjs.Rectangle(-125,-57.6,250,115.3), new cjs.Rectangle(-125,-55,250,110)];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40.8,-40.8,81.7,81.7), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40.8,-40.8,81.7,81.7)];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_mc();
	this.instance.setTransform(0,0,0.962,0.961);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.6,250,115.3);
p.frameBounds = [rect, new cjs.Rectangle(-130,-60,260,120), new cjs.Rectangle(-125,-57.6,250,115.3), new cjs.Rectangle(-125,-55,250,110)];


(lib.play_again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_again_mc();
	this.instance.setTransform(0,0,0.962,0.961);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.6,250,115.3);
p.frameBounds = [rect, new cjs.Rectangle(-130,-60,260,120), new cjs.Rectangle(-125,-57.6,250,115.3), new cjs.Rectangle(-125,-55,250,110)];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_mc();
	this.instance.setTransform(0,0,0.962,0.961);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.6,250,115.3);
p.frameBounds = [rect, new cjs.Rectangle(-130,-60,260,120), new cjs.Rectangle(-125,-57.6,250,115.3), new cjs.Rectangle(-125,-55,250,110)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_mc();
	this.instance.setTransform(0,0,0.962,0.961);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.6,250,115.3);
p.frameBounds = [rect, new cjs.Rectangle(-130,-60,260,120), new cjs.Rectangle(-125,-57.6,250,115.3), new cjs.Rectangle(-125,-55,250,110)];


(lib.next_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.next_1_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.96,scaleY:0.96},14).to({scaleX:1,scaleY:1},20).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-60,260,120);
p.frameBounds = [rect, new cjs.Rectangle(-129.6,-59.8,259.3,119.7), new cjs.Rectangle(-129.2,-59.6,258.6,119.3), new cjs.Rectangle(-128.9,-59.4,257.9,119), new cjs.Rectangle(-128.5,-59.3,257.2,118.7), new cjs.Rectangle(-128.2,-59.1,256.5,118.3), new cjs.Rectangle(-127.8,-58.9,255.7,118), new cjs.Rectangle(-127.4,-58.8,255,117.7), new cjs.Rectangle(-127.1,-58.6,254.3,117.3), new cjs.Rectangle(-126.7,-58.4,253.6,117), new cjs.Rectangle(-126.4,-58.3,252.9,116.6), new cjs.Rectangle(-126,-58.1,252.2,116.3), new cjs.Rectangle(-125.7,-57.9,251.4,116), new cjs.Rectangle(-125.3,-57.8,250.7,115.6), new cjs.Rectangle(-125,-57.6,250,115.3), new cjs.Rectangle(-125.2,-57.7,250.5,115.5), new cjs.Rectangle(-125.4,-57.8,251,115.8), new cjs.Rectangle(-125.7,-57.9,251.5,116), new cjs.Rectangle(-125.9,-58.1,252,116.2), new cjs.Rectangle(-126.2,-58.2,252.5,116.5), new cjs.Rectangle(-126.4,-58.3,253,116.7), new cjs.Rectangle(-126.7,-58.4,253.5,116.9), new cjs.Rectangle(-126.9,-58.5,254,117.2), new cjs.Rectangle(-127.2,-58.6,254.5,117.4), new cjs.Rectangle(-127.4,-58.8,255,117.7), new cjs.Rectangle(-127.7,-58.9,255.5,117.9), new cjs.Rectangle(-127.9,-59,256,118.1), new cjs.Rectangle(-128.2,-59.1,256.5,118.4), new cjs.Rectangle(-128.4,-59.2,257,118.6), new cjs.Rectangle(-128.7,-59.4,257.5,118.8), new cjs.Rectangle(-128.9,-59.5,258,119.1), new cjs.Rectangle(-129.2,-59.6,258.5,119.3), new cjs.Rectangle(-129.4,-59.7,259,119.5), new cjs.Rectangle(-129.7,-59.8,259.5,119.8), new cjs.Rectangle(-130,-60,260,120)];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AgQGBQgYgZAAgiQAAghAYgZIEKkMIkKkLQgYgYAAgiQAAgiAYgYQAWgZAjAAQAhAAAZAZIFGFGQAYAZABAgQgBAigYAYIlGFHQgYAYgiAAQgiAAgXgYgAmoGBQgZgZAAgiQAAghAZgZIENkMIkNkLQgZgYAAgiQAAgiAZgYQAYgZAiAAQAjAAAYAZIFEFGQAWAVACAeQADAbgQAYQgFAIgGAFIlEFHQgZAYgiAAQgiAAgYgYg");

	// animation
	this.instance = new lib.logo_4_mc();
	this.instance.setTransform(100,0,0.591,0.591,30);
	this.instance.cache(-77,-252,154,504);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({x:-100},30).wait(1));

	// graph
	this.instance_1 = new lib.nav_img();
	this.instance_1.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("ApXJYIAAyvISvAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();
	this.instance.setTransform(0,0,0.962,0.96);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.96,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:0.999,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.96,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.6,250,115.3);
p.frameBounds = [rect, new cjs.Rectangle(-130,-59.9,260,119.9), new cjs.Rectangle(-125,-57.6,250,115.3), new cjs.Rectangle(-125,-55,250,110)];


(lib.more_games_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_4_2_mc();
	this.instance.setTransform(93.7,82.3,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:30,x:94.7,y:85.8},16).to({rotation:15,x:93.7,y:82.3},17).wait(1));

	// animation
	this.instance_1 = new lib.more_games_5_2_mc();
	this.instance_1.setTransform(-28.9,86,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-24.5,x:-9.9,y:98.5},16).to({rotation:-15,x:-28.9,y:86},17).wait(1));

	// animation
	this.instance_2 = new lib.more_games_3_2_mc();
	this.instance_2.setTransform(39,88.5,0.4,0.4,0,0,0,76.7,80.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:80.8,rotation:-6.2,x:42.3,y:88.3},16).to({regY:80.7,rotation:0,x:39,y:88.5},17).wait(1));

	// animation
	this.instance_3 = new lib.more_games_1_2_mc();
	this.instance_3.setTransform(39,27.5,0.4,0.4,0,0,0,76.7,76.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({regX:76.5,regY:76.8,scaleY:0.23,rotation:-6.2,x:37,y:40.5},16).to({regX:76.7,regY:76.7,scaleY:0.4,rotation:0,x:39,y:27.5},17).wait(1));

	// animation
	this.instance_4 = new lib.more_games_6_2_mc();
	this.instance_4.setTransform(-6.1,58);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:7.2,x:6.4,y:73.1},16).to({rotation:0,x:-6.1,y:58},17).wait(1));

	// animation
	this.instance_5 = new lib.more_games_7_2_mc();
	this.instance_5.setTransform(78.4,66.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({y:56.2},16).to({y:66.2},17).wait(1));

	// animation
	this.instance_6 = new lib.more_games_8_2_mc();
	this.instance_6.setTransform(44.1,128.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({rotation:24},16).to({rotation:0},17).wait(1));

	// animation
	this.instance_7 = new lib.more_games_9_2_mc();
	this.instance_7.setTransform(40.8,68.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({scaleX:0.85,scaleY:0.85,y:93.1},16).to({scaleX:1,scaleY:1,y:68.1},17).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.1,-11.4,190.5,173.1);
p.frameBounds = [rect, new cjs.Rectangle(-63.3,-9.1,190.1,171.9), new cjs.Rectangle(-62.4,-6.8,190,170.9), new cjs.Rectangle(-61.7,-5.2,189.9,170.7), new cjs.Rectangle(-60.8,-4.4,189.5,171), new cjs.Rectangle(-59.9,-3.6,189.3,171.5), new cjs.Rectangle(-59.2,-2.7,189.1,171.8), new cjs.Rectangle(-58.3,-1.9,188.9,172.1), new cjs.Rectangle(-57.5,-1.1,188.5,172.5), new cjs.Rectangle(-56.7,-0.3,188.4,172.8), new cjs.Rectangle(-55.8,0.5,188.2,173.1), new cjs.Rectangle(-55.1,1.4,187.9,173.3), new cjs.Rectangle(-54.2,2.2,187.5,173.5), new cjs.Rectangle(-53.2,3,187.1,173.6), new cjs.Rectangle(-52.4,3.8,186.8,173.8), new cjs.Rectangle(-51.6,4.7,186.5,173.9), new cjs.Rectangle(-50.8,5.5,186.3,174.1), new cjs.Rectangle(-51.5,4.7,186.5,173.9), new cjs.Rectangle(-52.4,4,186.9,173.8), new cjs.Rectangle(-53.2,3.2,187.2,173.8), new cjs.Rectangle(-53.9,2.4,187.4,173.6), new cjs.Rectangle(-54.7,1.6,187.7,173.4), new cjs.Rectangle(-55.5,0.9,188,173.2), new cjs.Rectangle(-56.4,0,188.4,173), new cjs.Rectangle(-57.2,-0.7,188.6,172.7), new cjs.Rectangle(-57.9,-1.5,188.8,172.5), new cjs.Rectangle(-58.7,-2.2,189,172), new cjs.Rectangle(-59.5,-3.1,189.3,171.7), new cjs.Rectangle(-60.3,-3.7,189.5,171.4), new cjs.Rectangle(-61,-4.5,189.7,170.9), new cjs.Rectangle(-61.8,-5.3,189.8,170.5), new cjs.Rectangle(-62.5,-7.1,190.1,171.2), new cjs.Rectangle(-63.4,-9.3,190.2,172.1), new cjs.Rectangle(-64.1,-11.4,190.5,173.1)];


(lib.logo_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AH0MEQhoAhhlgZQhugbgnhSQgWAjgqAZQgoAXgwAKQgxAJgugFQgwgGgfgUQgeANguALQhCARgrgFQg8gIgYg0QgQAUgdASQgaAQghAMQhWAehTgPQhfgRgdhFQgRgmAKgoQAdh4ANh2QARiRgOhfQgjALggAAQg5gCgigoQhtBjiGArQiQAviDgjQi3gxgEhuQgDgXAJgrIAliwQhJgbgwhAQg3hHAGhYQADhPA8hKQBFhTCDg9QBUgoBigWQBsgZBiAEQDuAIBXClQBzgwBNAsQA5gnA+ABQBEAAApAwQBMg1BUgOQA9gLA4ANQA+APAnAoQAjgdA0gUQA1gUA1gFQB+gLA1BKQApgZA0gPQA2gOAzABIASgwQBehJAkgRQBEghBYAJQBHAIAoAsQApAsABBGQA0hBB5ARQBFAJAsAfQAzAkAIA9QBdAAA0A8QBKgXBQAbQBIAZApBDQAlA9ACBWQADBTgfBTQggBUg7A/QhgByiRAhIAPAwIguAsIgWAHQhbAdgjAHQhIAOg1gSQgqgQgggjIggAiIgQAAQATBjgiBnQgiBphLBFQgYAagbAVQhLA4hbAHIgZABQhOAAhFgng");

	// animation
	this.instance = new lib.logo_4_mc();
	this.instance.setTransform(-300,0,1,1,30);
	this.instance.cache(-77,-252,154,504);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:300},29).wait(71));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-90,380,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_mc();
	this.instance.setTransform(0,0,0.962,0.961);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.6,250,115.3);
p.frameBounds = [rect, new cjs.Rectangle(-130,-60,260,120), new cjs.Rectangle(-125,-57.6,250,115.3), new cjs.Rectangle(-125,-55,250,110)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_mc();
	this.instance.setTransform(0,0,0.962,0.961);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:1}}]}).to({state:[{t:this.instance,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance,p:{scaleX:0.962,scaleY:0.961,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.6,250,115.3);
p.frameBounds = [rect, new cjs.Rectangle(-130,-60,260,120), new cjs.Rectangle(-125,-57.7,250,115.3), new cjs.Rectangle(-125,-55,250,110)];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_body_2_mc();
	this.instance.setTransform(0,0,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_body_1_mc();
	this.instance.setTransform(0,0,0.905,0.905);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.cancelRedirect_btn = new lib.cancel_redirect_btn();
	this.cancelRedirect_btn.setTransform(400,510);
	new cjs.ButtonHelper(this.cancelRedirect_btn, 0, 1, 2, false, new lib.cancel_redirect_btn(), 3);

	this.playRedirect_btn = new lib.play_redirect_btn();
	this.playRedirect_btn.setTransform(400,380);
	new cjs.ButtonHelper(this.playRedirect_btn, 0, 1, 2, false, new lib.play_redirect_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.playRedirect_btn},{t:this.cancelRedirect_btn}]}).wait(1));

	// banner
	this.banner_mc = new lib.redirect_5_mc();
	this.banner_mc.setTransform(400,194);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_4_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_24_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.preloader_28_mc();
	this.instance.setTransform(-0.3,0.6,1,1,0,0,0,11.5,11.5);

	this.instance_1 = new lib.preloader_22_mc();
	this.instance_1.setTransform(-0.7,-0.8,1,1,0,0,0,1.6,2.6);

	this.instance_2 = new lib.preloader_26_mc();
	this.instance_2.setTransform(0,0,1,1,0,0,0,18,18);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.preloader_21_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_105 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(105).call(this.frame_105).wait(1));

	// graph
	this.instance = new lib.preloader_24_mc();
	this.instance.setTransform(-161.7,-27.6,0.466,0.466,132);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(102).to({_off:false},0).wait(4));

	// graph
	this.instance_1 = new lib.preloader_24_mc();
	this.instance_1.setTransform(-146.6,-10.4,0.717,0.717,132);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(92).to({_off:false},0).wait(14));

	// graph
	this.instance_2 = new lib.preloader_24_mc();
	this.instance_2.setTransform(-161.7,5.3,1.74,1.74,132);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(84).to({_off:false},0).wait(22));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhEFmQgjgbgaAAQgaAAgjAbQgVARg1A0QA0g1AQgUQAcgkAAgaQAAgagcgkQgQgUg0g1QA1A0AVARQAjAcAaAAQAaAAAjgcQAVgRAzg0QgyA1gRAUQgbAkAAAaQAAAaAbAkQARAUAyA1Qgzg0gVgRgADMgLQgQAAgrAoQAmglADgNQAEgSggghIgMALIAMgMIgOgNIAOANQAOgPgDgLQgDgHgUgVQAYAYAJAAQAJAAAYgYQgYAZAAAJQAAAIAYAZQgVgVgHgDQgKgDgQAOQAiAhARgEQAOgDAogmQgrArAAAPQAAAPAtAsQgugrgPAAgAhplcQgQgBgrArQAqgsAAgOQAAgQgtguQAuAtAQAAQAPAAAugtQgtAuAAAQQAAAOAqAsQgrgrgPABg");
	this.shape.setTransform(-156.1,-9.1,0.511,0.511);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(84).to({_off:false},0).wait(22));

	// graph
	this.instance_3 = new lib.preloader_3_tween("synched",0);
	this.instance_3.setTransform(1191.4,271.6,4.528,4.528);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(56).to({_off:false},0).to({scaleX:1,scaleY:1,x:134.8,y:49.4,alpha:1},23,cjs.Ease.get(1)).to({scaleX:0.94,scaleY:0.94,x:117.7,y:45.4},2,cjs.Ease.get(-1)).to({scaleX:1,scaleY:1,x:134.8,y:49.4},2).wait(23));

	// graph
	this.instance_4 = new lib.preloader_1_tween("synched",0);
	this.instance_4.setTransform(-0.3,1.6);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(22).to({_off:false},0).to({alpha:1},3).to({alpha:0},4).to({alpha:1},3).to({alpha:0.57},2).to({alpha:1},2).to({startPosition:0},30).wait(40));

	// graph
	this.instance_5 = new lib.preloader_2_tween("synched",0);
	this.instance_5.setTransform(-1.5,7.3,0.046,0.046);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1).to({_off:false},0).to({scaleX:1,scaleY:1,x:-0.3,y:1.6,alpha:1},13).to({scaleX:0.88,scaleY:0.88},4).to({scaleX:1,scaleY:1},4).to({startPosition:0},44).wait(40));

	// graph
	this.instance_6 = new lib.preloader_4_tween("synched",0);
	this.instance_6.setTransform(-1.5,7.6,0.046,0.046);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1).to({_off:false},0).to({scaleX:1,scaleY:1,alpha:1},13).to({scaleX:0.9,scaleY:0.9},4).to({scaleX:1,scaleY:1},4).to({startPosition:0},44).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, new cjs.Rectangle(-11.6,3.8,20.1,9.1), new cjs.Rectangle(-27.7,-2.2,52.4,23.8), new cjs.Rectangle(-43.9,-8.3,84.7,38.5), new cjs.Rectangle(-60,-14.3,117,53.2), new cjs.Rectangle(-76.2,-20.4,149.3,67.9), new cjs.Rectangle(-92.3,-26.5,181.6,82.6), new cjs.Rectangle(-108.4,-32.5,213.9,97.3), new cjs.Rectangle(-124.6,-38.6,246.2,111.9), new cjs.Rectangle(-140.8,-44.6,278.5,126.6), new cjs.Rectangle(-156.9,-50.7,310.8,141.3), new cjs.Rectangle(-173.1,-56.7,343.1,156), new cjs.Rectangle(-189.2,-62.7,375.4,170.7), new cjs.Rectangle(-205.3,-68.8,407.7,185.3), new cjs.Rectangle(-221.5,-74.9,440,200), new cjs.Rectangle(-215.8,-72.7,428.5,194.8), new cjs.Rectangle(-210,-70.6,417,189.6), new cjs.Rectangle(-204.3,-68.4,405.5,184.3), new cjs.Rectangle(-198.5,-66.2,393.9,179.1), new cjs.Rectangle(-204.2,-68.4,405.4,184.3), new cjs.Rectangle(-210,-70.6,417,189.6), new cjs.Rectangle(-215.7,-72.7,428.5,194.8), rect=new cjs.Rectangle(-221.5,-74.9,440,200), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-221.5,-120.7,440,320.1), new cjs.Rectangle(-221.5,-113.4,440,298.8), new cjs.Rectangle(-221.5,-106.7,440,278.5), new cjs.Rectangle(-221.5,-100.3,440,259.2), new cjs.Rectangle(-221.5,-94.1,440,240.9), new cjs.Rectangle(-221.5,-88.3,440,223.4), new cjs.Rectangle(-221.5,-82.7,440,207.9), new cjs.Rectangle(-221.5,-77.5,440,202.6), rect=new cjs.Rectangle(-221.5,-74.9,440,200), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"end":120});

	// timeline functions:
	this.frame_120 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(120).call(this.frame_120).wait(1));

	// logo
	this.logo_mc = new lib.preloader_21_mc();
	this.logo_mc.setTransform(-1.8,130.1,0.85,0.855,0,0,0,-2.1,152.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(121));

	// animation
	this.instance = new lib.preloader_29_mc();
	this.instance.alpha = 0.262;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(121));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(6.8,-4,8,8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.preloader_12_mc();
	this.instance.setTransform(0,0,1.25,1.25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_10_mc();
	this.instance_1.setTransform(0,0,1.333,1.333);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-408.1,-141.4,528.1,282.8);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_3_mc();
	this.indicator_mc.setTransform(150,15,1,1,0,0,0,150,15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-450,-25,610,50);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.text = new cjs.Text("instruction", "46px 'Lobster 1.4'", "#FF0000");
	this.text.lineHeight = 60;
	this.text.lineWidth = 278;
	this.text.setTransform(272,256);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// screen
	this.screen_mc = new lib.instruction_1_mc();
	this.screen_mc.setTransform(600,300,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.makeup_closet3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(151,-60);

	this.eyelashes_1 = new lib.eyelashes_1_mc();
	this.eyelashes_1.setTransform(151,-60);

	this.shadows_1 = new lib.shadows_1_mc();
	this.shadows_1.setTransform(151,-60);

	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(151,-60);

	this.hair_1 = new lib.hair_1_mc();
	this.hair_1.setTransform(151,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.lips_1}]}).to({state:[{t:this.eyelashes_1}]},1).to({state:[{t:this.shadows_1}]},1).to({state:[{t:this.blush_0}]},1).to({state:[{t:this.hair_1}]},1).wait(1));

	// options
	this.lips_7 = new lib.lips_7_3_mc();
	this.lips_7.setTransform(50,120);

	this.lips_6 = new lib.lips_6_3_mc();
	this.lips_6.setTransform(-60,120);

	this.lips_5 = new lib.lips_5_3_mc();
	this.lips_5.setTransform(50,10);

	this.lips_4 = new lib.lips_4_3_mc();
	this.lips_4.setTransform(-60,10);

	this.lips_3 = new lib.lips_3_3_mc();
	this.lips_3.setTransform(50,-100);

	this.lips_2 = new lib.lips_2_3_mc();
	this.lips_2.setTransform(-60,-100);

	this.eyelashes_7 = new lib.eyelashes_7_3_mc();
	this.eyelashes_7.setTransform(75,110);

	this.eyelashes_6 = new lib.eyelashes_6_3_mc();
	this.eyelashes_6.setTransform(-35,110);

	this.eyelashes_5 = new lib.eyelashes_5_3_mc();
	this.eyelashes_5.setTransform(35,0);

	this.eyelashes_4 = new lib.eyelashes_4_3_mc();
	this.eyelashes_4.setTransform(-75,0);

	this.eyelashes_3 = new lib.eyelashes_3_3_mc();
	this.eyelashes_3.setTransform(75,-110);

	this.eyelashes_2 = new lib.eyelashes_2_3_mc();
	this.eyelashes_2.setTransform(-35,-110);

	this.shadows_7 = new lib.shadows_7_3_mc();
	this.shadows_7.setTransform(62,102);

	this.shadows_6 = new lib.shadows_6_3_mc();
	this.shadows_6.setTransform(-62,102);

	this.shadows_5 = new lib.shadows_5_3_mc();
	this.shadows_5.setTransform(62,0);

	this.shadows_4 = new lib.shadows_4_3_mc();
	this.shadows_4.setTransform(-62,0);

	this.shadows_3 = new lib.shadows_3_3_mc();
	this.shadows_3.setTransform(62,-102);

	this.shadows_2 = new lib.shadows_2_3_mc();
	this.shadows_2.setTransform(-62,-102);

	this.blush_6 = new lib.blush_6_1_mc();
	this.blush_6.setTransform(60,106);

	this.blush_5 = new lib.blush_5_1_mc();
	this.blush_5.setTransform(-60,106);

	this.blush_4 = new lib.blush_4_1_mc();
	this.blush_4.setTransform(60,2);

	this.blush_3 = new lib.blush_3_1_mc();
	this.blush_3.setTransform(-60,2);

	this.blush_2 = new lib.blush_2_1_mc();
	this.blush_2.setTransform(60,-102);

	this.blush_1 = new lib.blush_1_1_mc();
	this.blush_1.setTransform(-60,-102);

	this.hair_7 = new lib.hair_7_3_mc();
	this.hair_7.setTransform(60,117);

	this.hair_6 = new lib.hair_6_3_mc();
	this.hair_6.setTransform(-60,117);

	this.hair_5 = new lib.hair_5_3_mc();
	this.hair_5.setTransform(60,2);

	this.hair_4 = new lib.hair_4_3_mc();
	this.hair_4.setTransform(-60,2);

	this.hair_3 = new lib.hair_3_3_mc();
	this.hair_3.setTransform(60,-113);

	this.hair_2 = new lib.hair_2_3_mc();
	this.hair_2.setTransform(-60,-113);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6},{t:this.lips_7}]}).to({state:[{t:this.eyelashes_2},{t:this.eyelashes_3},{t:this.eyelashes_4},{t:this.eyelashes_5},{t:this.eyelashes_6},{t:this.eyelashes_7}]},1).to({state:[{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6},{t:this.shadows_7}]},1).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]},1).to({state:[{t:this.hair_2},{t:this.hair_3},{t:this.hair_4},{t:this.hair_5},{t:this.hair_6},{t:this.hair_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105,-156,276,332);
p.frameBounds = [rect, new cjs.Rectangle(-125,-165,296,330), new cjs.Rectangle(-122,-147,293,294), new cjs.Rectangle(-110,-152,281,308), new cjs.Rectangle(-113.9,-168.7,285,341.4)];


(lib.makeup_closet2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(151,-60);

	this.eyelashes_1 = new lib.eyelashes_1_mc();
	this.eyelashes_1.setTransform(151,-60);

	this.shadows_1 = new lib.shadows_1_mc();
	this.shadows_1.setTransform(151,-60);

	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(151,-60);

	this.hair_1 = new lib.hair_1_mc();
	this.hair_1.setTransform(151,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.lips_1}]}).to({state:[{t:this.eyelashes_1}]},1).to({state:[{t:this.shadows_1}]},1).to({state:[{t:this.blush_0}]},1).to({state:[{t:this.hair_1}]},1).wait(1));

	// options
	this.lips_7 = new lib.lips_7_2_mc();
	this.lips_7.setTransform(50,120);

	this.lips_6 = new lib.lips_6_2_mc();
	this.lips_6.setTransform(-60,120);

	this.lips_5 = new lib.lips_5_2_mc();
	this.lips_5.setTransform(50,10);

	this.lips_4 = new lib.lips_4_2_mc();
	this.lips_4.setTransform(-60,10);

	this.lips_3 = new lib.lips_3_2_mc();
	this.lips_3.setTransform(50,-100);

	this.lips_2 = new lib.lips_2_2_mc();
	this.lips_2.setTransform(-60,-100);

	this.eyelashes_7 = new lib.eyelashes_7_2_mc();
	this.eyelashes_7.setTransform(75,110);

	this.eyelashes_6 = new lib.eyelashes_6_2_mc();
	this.eyelashes_6.setTransform(-35,110);

	this.eyelashes_5 = new lib.eyelashes_5_2_mc();
	this.eyelashes_5.setTransform(35,0);

	this.eyelashes_4 = new lib.eyelashes_4_2_mc();
	this.eyelashes_4.setTransform(-75,0);

	this.eyelashes_3 = new lib.eyelashes_3_2_mc();
	this.eyelashes_3.setTransform(75,-110);

	this.eyelashes_2 = new lib.eyelashes_2_2_mc();
	this.eyelashes_2.setTransform(-35,-110);

	this.shadows_7 = new lib.shadows_7_2_mc();
	this.shadows_7.setTransform(62,102);

	this.shadows_6 = new lib.shadows_6_2_mc();
	this.shadows_6.setTransform(-62,102);

	this.shadows_5 = new lib.shadows_5_2_mc();
	this.shadows_5.setTransform(62,0);

	this.shadows_4 = new lib.shadows_4_2_mc();
	this.shadows_4.setTransform(-62,0);

	this.shadows_3 = new lib.shadows_3_2_mc();
	this.shadows_3.setTransform(62,-102);

	this.shadows_2 = new lib.shadows_2_2_mc();
	this.shadows_2.setTransform(-62,-102);

	this.blush_6 = new lib.blush_6_1_mc();
	this.blush_6.setTransform(60,106);

	this.blush_5 = new lib.blush_5_1_mc();
	this.blush_5.setTransform(-60,106);

	this.blush_4 = new lib.blush_4_1_mc();
	this.blush_4.setTransform(60,2);

	this.blush_3 = new lib.blush_3_1_mc();
	this.blush_3.setTransform(-60,2);

	this.blush_2 = new lib.blush_2_1_mc();
	this.blush_2.setTransform(60,-102);

	this.blush_1 = new lib.blush_1_1_mc();
	this.blush_1.setTransform(-60,-102);

	this.hair_7 = new lib.hair_7_2_mc();
	this.hair_7.setTransform(60,117);

	this.hair_6 = new lib.hair_6_2_mc();
	this.hair_6.setTransform(-60,117);

	this.hair_5 = new lib.hair_5_2_mc();
	this.hair_5.setTransform(60,2);

	this.hair_4 = new lib.hair_4_2_mc();
	this.hair_4.setTransform(-60,2);

	this.hair_3 = new lib.hair_3_2_mc();
	this.hair_3.setTransform(60,-113);

	this.hair_2 = new lib.hair_2_2_mc();
	this.hair_2.setTransform(-60,-113);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6},{t:this.lips_7}]}).to({state:[{t:this.eyelashes_2},{t:this.eyelashes_3},{t:this.eyelashes_4},{t:this.eyelashes_5},{t:this.eyelashes_6},{t:this.eyelashes_7}]},1).to({state:[{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6},{t:this.shadows_7}]},1).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]},1).to({state:[{t:this.hair_2},{t:this.hair_3},{t:this.hair_4},{t:this.hair_5},{t:this.hair_6},{t:this.hair_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105,-156,276,332);
p.frameBounds = [rect, new cjs.Rectangle(-125,-165,296,330), new cjs.Rectangle(-122,-147,293,294), new cjs.Rectangle(-110,-152,281,308), new cjs.Rectangle(-113.9,-168.7,285,341.4)];


(lib.makeup_closet = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(151,-60);

	this.eyelashes_1 = new lib.eyelashes_1_mc();
	this.eyelashes_1.setTransform(151,-60);

	this.shadows_1 = new lib.shadows_1_mc();
	this.shadows_1.setTransform(151,-60);

	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(151,-60);

	this.hair_1 = new lib.hair_1_mc();
	this.hair_1.setTransform(151,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.lips_1}]}).to({state:[{t:this.eyelashes_1}]},1).to({state:[{t:this.shadows_1}]},1).to({state:[{t:this.blush_0}]},1).to({state:[{t:this.hair_1}]},1).wait(1));

	// options
	this.lips_7 = new lib.lips_7_1_mc();
	this.lips_7.setTransform(50,120);

	this.lips_6 = new lib.lips_6_1_mc();
	this.lips_6.setTransform(-60,120);

	this.lips_5 = new lib.lips_5_1_mc();
	this.lips_5.setTransform(50,10);

	this.lips_4 = new lib.lips_4_1_mc();
	this.lips_4.setTransform(-60,10);

	this.lips_3 = new lib.lips_3_1_mc();
	this.lips_3.setTransform(50,-100);

	this.lips_2 = new lib.lips_2_1_mc();
	this.lips_2.setTransform(-60,-100);

	this.eyelashes_7 = new lib.eyelashes_7_1_mc();
	this.eyelashes_7.setTransform(75,110);

	this.eyelashes_6 = new lib.eyelashes_6_1_mc();
	this.eyelashes_6.setTransform(-35,110);

	this.eyelashes_5 = new lib.eyelashes_5_1_mc();
	this.eyelashes_5.setTransform(35,0);

	this.eyelashes_4 = new lib.eyelashes_4_1_mc();
	this.eyelashes_4.setTransform(-75,0);

	this.eyelashes_3 = new lib.eyelashes_3_1_mc();
	this.eyelashes_3.setTransform(75,-110);

	this.eyelashes_2 = new lib.eyelashes_2_1_mc();
	this.eyelashes_2.setTransform(-35,-110);

	this.shadows_7 = new lib.shadows_7_1_mc();
	this.shadows_7.setTransform(62,102);

	this.shadows_6 = new lib.shadows_6_1_mc();
	this.shadows_6.setTransform(-62,102);

	this.shadows_5 = new lib.shadows_5_1_mc();
	this.shadows_5.setTransform(62,0);

	this.shadows_4 = new lib.shadows_4_1_mc();
	this.shadows_4.setTransform(-62,0);

	this.shadows_3 = new lib.shadows_3_1_mc();
	this.shadows_3.setTransform(62,-102);

	this.shadows_2 = new lib.shadows_2_1_mc();
	this.shadows_2.setTransform(-62,-102);

	this.blush_6 = new lib.blush_6_1_mc();
	this.blush_6.setTransform(60,106);

	this.blush_5 = new lib.blush_5_1_mc();
	this.blush_5.setTransform(-60,106);

	this.blush_4 = new lib.blush_4_1_mc();
	this.blush_4.setTransform(60,2);

	this.blush_3 = new lib.blush_3_1_mc();
	this.blush_3.setTransform(-60,2);

	this.blush_2 = new lib.blush_2_1_mc();
	this.blush_2.setTransform(60,-102);

	this.blush_1 = new lib.blush_1_1_mc();
	this.blush_1.setTransform(-60,-102);

	this.hair_7 = new lib.hair_7_1_mc();
	this.hair_7.setTransform(60,117);

	this.hair_6 = new lib.hair_6_1_mc();
	this.hair_6.setTransform(-60,117);

	this.hair_5 = new lib.hair_5_1_mc();
	this.hair_5.setTransform(60,2);

	this.hair_4 = new lib.hair_4_1_mc();
	this.hair_4.setTransform(-60,2);

	this.hair_3 = new lib.hair_3_1_mc();
	this.hair_3.setTransform(60,-113);

	this.hair_2 = new lib.hair_2_1_mc();
	this.hair_2.setTransform(-60,-113);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6},{t:this.lips_7}]}).to({state:[{t:this.eyelashes_2},{t:this.eyelashes_3},{t:this.eyelashes_4},{t:this.eyelashes_5},{t:this.eyelashes_6},{t:this.eyelashes_7}]},1).to({state:[{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6},{t:this.shadows_7}]},1).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]},1).to({state:[{t:this.hair_2},{t:this.hair_3},{t:this.hair_4},{t:this.hair_5},{t:this.hair_6},{t:this.hair_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105,-156,276,332);
p.frameBounds = [rect, new cjs.Rectangle(-125,-165,296,330), new cjs.Rectangle(-122,-147,293,294), new cjs.Rectangle(-110,-152,281,308), new cjs.Rectangle(-113.5,-168.7,284.5,342.7)];


(lib.location_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(95,85);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_6_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_6_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,285)];


(lib.location_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(95,85);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_5_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_5_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,285)];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(95,85);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_4_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_4_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,285)];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(95,85);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_3_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_3_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,285)];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(95,85);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_2_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_2_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,285)];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.body_check_2_mc();
	this.instance.setTransform(95,85);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_1_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_1_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,285)];


(lib.indicator_part_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// shadow
	this.instance = new lib.indicator_part_3_mc();
	this.instance.alpha = 0.5;
	this.instance.cache(-2,-2,364,36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("A5mCgQhCAAgwgwQgugugBhCQABhAAugwQAwguBCgBIZbAAIALANIAMgNIZbAAQBCABAwAuQAuAwABBAQgBBCguAuQgwAwhCAAg");
	mask.setTransform(180,16);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(150.1,-39.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_part_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance_1 = new lib.indicator_part_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,360,32);
p.frameBounds = [rect];


(lib.hint_rub_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// graph
	this.instance = new lib.animation_rubbing_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect, rect];


(lib.hint_rub_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		if(this.body_mc)
		{
			if(createjs.Touch.isSupported())
			{
				this.body_mc.gotoAndStop(1);
			}
			else
			{
				this.body_mc.gotoAndStop(0);
			}
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.hint_rub_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-61.3,180,111.4);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.hero_3 = new lib.hero3();
	this.hero_3.setTransform(956.8,320.1,0.6,0.6,0,0,0,102.9,288.4);

	this.hero_2 = new lib.hero2();
	this.hero_2.setTransform(430.2,302.1,0.6,0.6,0,0,0,267,28.5);

	this.hero_1 = new lib.hero1();
	this.hero_1.setTransform(426.8,328.1,0.6,0.6,0,0,0,103,288.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hero_1,p:{regX:103,regY:288.5,scaleX:0.6,scaleY:0.6,x:426.8,y:328.1}},{t:this.hero_2,p:{regX:267,regY:28.5,scaleX:0.6,scaleY:0.6,x:430.2,y:302.1}},{t:this.hero_3,p:{scaleX:0.6,scaleY:0.6,x:956.8,y:320.1}}]}).to({state:[{t:this.hero_1,p:{regX:102.9,regY:288.4,scaleX:1,scaleY:1,x:825.9,y:435.4}}]},1).to({state:[{t:this.hero_2,p:{regX:266.9,regY:28.4,scaleX:1,scaleY:1,x:434.9,y:386.4}}]},1).to({state:[{t:this.hero_3,p:{scaleX:1,scaleY:1,x:910.9,y:399.4}}]},1).to({state:[{t:this.hero_1,p:{regX:103,regY:288.5,scaleX:0.6,scaleY:0.6,x:426.8,y:328.1}},{t:this.hero_2,p:{regX:267,regY:28.5,scaleX:0.6,scaleY:0.6,x:430.2,y:302.1}},{t:this.hero_3,p:{scaleX:0.6,scaleY:0.6,x:956.8,y:320.1}}]},1).to({state:[{t:this.hero_1,p:{regX:102.9,regY:288.4,scaleX:1,scaleY:1,x:825.9,y:435.4}}]},1).to({state:[{t:this.hero_2,p:{regX:266.9,regY:28.4,scaleX:1,scaleY:1,x:434.9,y:386.4}}]},1).to({state:[{t:this.hero_3,p:{scaleX:1,scaleY:1,x:910.9,y:399.4}}]},1).to({state:[{t:this.hero_1,p:{regX:103,regY:288.5,scaleX:0.6,scaleY:0.6,x:426.8,y:328.1}},{t:this.hero_2,p:{regX:267,regY:28.5,scaleX:0.6,scaleY:0.6,x:430.2,y:302.1}},{t:this.hero_3,p:{scaleX:0.6,scaleY:0.6,x:956.8,y:320.1}}]},1).to({state:[{t:this.hero_1,p:{regX:102.9,regY:288.4,scaleX:1,scaleY:1,x:825.9,y:435.4}}]},1).to({state:[{t:this.hero_2,p:{regX:266.9,regY:28.4,scaleX:1,scaleY:1,x:434.9,y:386.4}}]},1).to({state:[{t:this.hero_3,p:{scaleX:1,scaleY:1,x:910.9,y:399.4}}]},1).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.instance_1 = new lib.background_2_img();
	this.instance_1.setTransform(-200,0);

	this.instance_2 = new lib.background_3_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},4).to({state:[{t:this.instance_2}]},4).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect, new cjs.Rectangle(-200,0,1200,841.9), new cjs.Rectangle(-200,-55.8,1200,884.6), new cjs.Rectangle(-200,0,1200,812.9), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,0,1200,841.9), new cjs.Rectangle(-200,-55.8,1200,884.6), new cjs.Rectangle(-200,0,1200,812.9), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,0,1200,841.9), new cjs.Rectangle(-200,-55.8,1200,884.6), new cjs.Rectangle(-200,0,1200,812.9)];


(lib.closet3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(-190,-200);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(192,60);

	this.scarf_0 = new lib.scarf_0_mc();
	this.scarf_0.setTransform(192,-150);

	this.stockings_0 = new lib.stockings_0_mc();
	this.stockings_0.setTransform(-190,60);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-190,-150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.jacket_0}]},3).to({state:[{t:this.glasses_0},{t:this.stockings_0},{t:this.scarf_0},{t:this.accessory_0}]},2).wait(1));

	// options
	this.top_3 = new lib.top_3_3_mc();
	this.top_3.setTransform(-120,-210);

	this.top_8 = new lib.top_8_3_mc();
	this.top_8.setTransform(0,-210);

	this.bottom_6 = new lib.bottom_6_3_mc();
	this.bottom_6.setTransform(-110,-50);

	this.shoes_3 = new lib.shoes_3_3_mc();
	this.shoes_3.setTransform(80,153.4);

	this.shoes_2 = new lib.shoes_2_3_mc();
	this.shoes_2.setTransform(-80,152.1);

	this.bottom_3 = new lib.bottom_3_3_mc();
	this.bottom_3.setTransform(0,-50);

	this.bottom_2 = new lib.bottom_2_3_mc();
	this.bottom_2.setTransform(110,-50);

	this.top_2 = new lib.top_2_3_mc();
	this.top_2.setTransform(120,-210);

	this.top_4 = new lib.top_4_3_mc();
	this.top_4.setTransform(0,-210);

	this.top_5 = new lib.top_5_3_mc();
	this.top_5.setTransform(-120,-210);

	this.top_6 = new lib.top_6_3_mc();
	this.top_6.setTransform(120,-210);

	this.bottom_5 = new lib.bottom_5_3_mc();
	this.bottom_5.setTransform(-110,-50);

	this.bottom_1 = new lib.bottom_1_3_mc();
	this.bottom_1.setTransform(0,-50);

	this.shoes_5 = new lib.shoes_5_3_mc();
	this.shoes_5.setTransform(70,151.4);

	this.shoes_4 = new lib.shoes_4_3_mc();
	this.shoes_4.setTransform(-70,153.2);

	this.bottom_4 = new lib.bottom_4_3_mc();
	this.bottom_4.setTransform(110,-50);

	this.shoes_6 = new lib.shoes_6_3_mc();
	this.shoes_6.setTransform(80,148.5);

	this.shoes_1 = new lib.shoes_1_3_mc();
	this.shoes_1.setTransform(-80,146);

	this.top_1 = new lib.top_1_3_mc();
	this.top_1.setTransform(80,-210);

	this.bottom_8 = new lib.bottom_8_3_mc();
	this.bottom_8.setTransform(80,-50);

	this.bottom_7 = new lib.bottom_7_3_mc();
	this.bottom_7.setTransform(-80,-50);

	this.top_7 = new lib.top_7_3_mc();
	this.top_7.setTransform(-80,-210);

	this.jacket_4 = new lib.jacket_4_3_mc();
	this.jacket_4.setTransform(90,-50);

	this.jacket_3 = new lib.jacket_3_3_mc();
	this.jacket_3.setTransform(-90,-50);

	this.jacket_2 = new lib.jacket_2_3_mc();
	this.jacket_2.setTransform(90,-210);

	this.jacket_1 = new lib.jacket_1_3_mc();
	this.jacket_1.setTransform(-90,-210);

	this.jacket_8 = new lib.jacket_8_3_mc();
	this.jacket_8.setTransform(-90,-210);

	this.jacket_7 = new lib.jacket_7_3_mc();
	this.jacket_7.setTransform(-90,-50);

	this.jacket_6 = new lib.jacket_6_3_mc();
	this.jacket_6.setTransform(90,-210);

	this.jacket_5 = new lib.jacket_5_3_mc();
	this.jacket_5.setTransform(90,-50);

	this.accessory_2 = new lib.accessory_2_3_mc();
	this.accessory_2.setTransform(58,16.8);

	this.stockings_1 = new lib.stockings_1_3_mc();
	this.stockings_1.setTransform(-79.6,16.4);

	this.scarf_1 = new lib.scarf_1_3_mc();
	this.scarf_1.setTransform(104.9,-37);

	this.accessory_3 = new lib.accessory_3_3_mc();
	this.accessory_3.setTransform(141.4,110.5);

	this.accessory_1 = new lib.accessory_1_3_mc();
	this.accessory_1.setTransform(-13.5,141);

	this.glasses_1 = new lib.glasses_1_3_mc();
	this.glasses_1.setTransform(-70.9,-112.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.top_2},{t:this.bottom_2},{t:this.bottom_3},{t:this.shoes_2},{t:this.shoes_3},{t:this.bottom_6},{t:this.top_8},{t:this.top_3}]}).to({state:[{t:this.bottom_4},{t:this.shoes_4},{t:this.shoes_5},{t:this.bottom_1},{t:this.bottom_5},{t:this.top_6},{t:this.top_5},{t:this.top_4}]},1).to({state:[{t:this.top_7},{t:this.bottom_7},{t:this.bottom_8},{t:this.top_1},{t:this.shoes_1},{t:this.shoes_6}]},1).to({state:[{t:this.jacket_1},{t:this.jacket_2},{t:this.jacket_3},{t:this.jacket_4}]},1).to({state:[{t:this.jacket_5},{t:this.jacket_6},{t:this.jacket_7},{t:this.jacket_8}]},1).to({state:[{t:this.glasses_1},{t:this.accessory_1},{t:this.accessory_3},{t:this.scarf_1},{t:this.stockings_1},{t:this.accessory_2}]},1).wait(1));

	// decor
	this.instance = new lib.pipe_mc();
	this.instance.setTransform(0,-40);

	this.instance_1 = new lib.pipe_mc();
	this.instance_1.setTransform(0,-200);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_2},{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-191,-215.7,402.9,399.6);
p.frameBounds = [rect, new cjs.Rectangle(-220.2,-215.3,419.3,398.9), new cjs.Rectangle(-182,-214.4,366,402.1), new cjs.Rectangle(-210,-220,394,350.6), new cjs.Rectangle(-210,-220,399.1,426.3), new cjs.Rectangle(-210,-170,422,353.7)];


(lib.closet2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(-190,-200);

	this.phone_0 = new lib.phone_0_mc();
	this.phone_0.setTransform(192,-150);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(192,60);

	this.stockings_0 = new lib.stockings_0_mc();
	this.stockings_0.setTransform(-190,60);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-190,-150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.jacket_0}]},3).to({state:[{t:this.glasses_0},{t:this.stockings_0},{t:this.accessory_0},{t:this.phone_0}]},2).wait(1));

	// options
	this.top_7 = new lib.top_7_2_mc();
	this.top_7.setTransform(-120,-210);

	this.top_3 = new lib.top_3_2_mc();
	this.top_3.setTransform(120,-210);

	this.top_2 = new lib.top_2_2_mc();
	this.top_2.setTransform(0,-210);

	this.bottom_2 = new lib.bottom_2_2_mc();
	this.bottom_2.setTransform(-120,-50);

	this.bottom_7 = new lib.bottom_7_2_mc();
	this.bottom_7.setTransform(0,-50);

	this.shoes_3 = new lib.shoes_3_2_mc();
	this.shoes_3.setTransform(100,157.9);

	this.shoes_2 = new lib.shoes_2_2_mc();
	this.shoes_2.setTransform(-100,157);

	this.bottom_3 = new lib.bottom_3_2_mc();
	this.bottom_3.setTransform(120,-50);

	this.bottom_4 = new lib.bottom_4_2_mc();
	this.bottom_4.setTransform(-120,-50);

	this.top_6 = new lib.top_6_2_mc();
	this.top_6.setTransform(120,-210);

	this.top_5 = new lib.top_5_2_mc();
	this.top_5.setTransform(0,-210);

	this.top_4 = new lib.top_4_2_mc();
	this.top_4.setTransform(-120,-210);

	this.shoes_6 = new lib.shoes_6_2_mc();
	this.shoes_6.setTransform(70,157.7);

	this.shoes_4 = new lib.shoes_4_2_mc();
	this.shoes_4.setTransform(-70,157.7);

	this.bottom_6 = new lib.bottom_6_2_mc();
	this.bottom_6.setTransform(0,-50);

	this.bottom_5 = new lib.bottom_5_2_mc();
	this.bottom_5.setTransform(120,-50);

	this.shoes_1 = new lib.shoes_1_2_mc();
	this.shoes_1.setTransform(-70,151.4);

	this.bottom_1 = new lib.bottom_1_2_mc();
	this.bottom_1.setTransform(-80,-50);

	this.top_1 = new lib.top_1_2_mc();
	this.top_1.setTransform(-90,-210);

	this.shoes_7 = new lib.shoes_7_2_mc();
	this.shoes_7.setTransform(70,156.9);

	this.bottom_8 = new lib.bottom_8_2_mc();
	this.bottom_8.setTransform(80,-50);

	this.top_8 = new lib.top_8_2_mc();
	this.top_8.setTransform(90,-210);

	this.jacket_4 = new lib.jacket_4_2_mc();
	this.jacket_4.setTransform(100,-210);

	this.jacket_3 = new lib.jacket_3_2_mc();
	this.jacket_3.setTransform(-90,-50);

	this.jacket_2 = new lib.jacket_2_2_mc();
	this.jacket_2.setTransform(90,-50);

	this.jacket_1 = new lib.jacket_1_2_mc();
	this.jacket_1.setTransform(-100,-210);

	this.jacket_6 = new lib.jacket_6_2_mc();
	this.jacket_6.setTransform(100,-50);

	this.jacket_8 = new lib.jacket_8_2_mc();
	this.jacket_8.setTransform(100,-210);

	this.jacket_7 = new lib.jacket_7_2_mc();
	this.jacket_7.setTransform(-70,-50);

	this.jacket_5 = new lib.jacket_5_2_mc();
	this.jacket_5.setTransform(-100,-210);

	this.shoes_5 = new lib.shoes_5_2_mc();
	this.shoes_5.setTransform(-88,153.5);

	this.phone_2 = new lib.phone_2_2_mc();
	this.phone_2.setTransform(125.9,-133.4);

	this.phone_1 = new lib.phone_1_2_mc();
	this.phone_1.setTransform(46.9,-137);

	this.stockings_1 = new lib.stockings_1_2_mc();
	this.stockings_1.setTransform(-80.6,20.5);

	this.accessory_2 = new lib.accessory_2_2_mc();
	this.accessory_2.setTransform(123.4,66.3);

	this.accessory_1 = new lib.accessory_1_2_mc();
	this.accessory_1.setTransform(43.5,49);

	this.glasses_1 = new lib.glasses_1_2_mc();
	this.glasses_1.setTransform(-85,-122.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bottom_3},{t:this.shoes_2},{t:this.shoes_3},{t:this.bottom_7},{t:this.bottom_2},{t:this.top_2},{t:this.top_3},{t:this.top_7}]}).to({state:[{t:this.bottom_5},{t:this.bottom_6},{t:this.shoes_4},{t:this.shoes_6},{t:this.top_4},{t:this.top_5},{t:this.top_6},{t:this.bottom_4}]},1).to({state:[{t:this.top_8},{t:this.bottom_8},{t:this.shoes_7},{t:this.top_1},{t:this.bottom_1},{t:this.shoes_1}]},1).to({state:[{t:this.jacket_1},{t:this.jacket_2},{t:this.jacket_3},{t:this.jacket_4}]},1).to({state:[{t:this.jacket_5},{t:this.jacket_7},{t:this.jacket_8},{t:this.jacket_6}]},1).to({state:[{t:this.glasses_1},{t:this.accessory_1},{t:this.accessory_2},{t:this.stockings_1},{t:this.phone_1},{t:this.phone_2},{t:this.shoes_5}]},1).wait(1));

	// decor
	this.instance = new lib.pipe_mc();
	this.instance.setTransform(0,-40);

	this.instance_1 = new lib.pipe_mc();
	this.instance_1.setTransform(0,-200);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_2},{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-207.6,-214.5,405.5,398.5);
p.frameBounds = [rect, new cjs.Rectangle(-253.8,-213.9,510.9,395.9), new cjs.Rectangle(-182,-216.2,410.3,402.7), new cjs.Rectangle(-221.2,-220,436.9,367.4), new cjs.Rectangle(-218.5,-220,439.1,359.2), new cjs.Rectangle(-210,-189.5,422,377.3)];


(lib.closet1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.jacket_0 = new lib.jacket_0_mc();
	this.jacket_0.setTransform(-190,-200);

	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(192,60);

	this.scarf_0 = new lib.scarf_0_mc();
	this.scarf_0.setTransform(-55,-40);

	this.stockings_0 = new lib.stockings_0_mc();
	this.stockings_0.setTransform(-190,60);

	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(192,-150);

	this.glasses_0 = new lib.glasses_0_mc();
	this.glasses_0.setTransform(-190,-150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.jacket_0}]},3).to({state:[{t:this.glasses_0},{t:this.headdress_0},{t:this.stockings_0},{t:this.scarf_0},{t:this.accessory_0}]},2).wait(1));

	// options
	this.top_3 = new lib.top_3_1_mc();
	this.top_3.setTransform(120,-210);

	this.top_2 = new lib.top_2_1_mc();
	this.top_2.setTransform(-120,-210);

	this.top_5 = new lib.top_5_1_mc();
	this.top_5.setTransform(0,-210);

	this.shoes_6 = new lib.shoes_6_1_mc();
	this.shoes_6.setTransform(-112.4,155);

	this.bottom_7 = new lib.bottom_7_1_mc();
	this.bottom_7.setTransform(-110,-50);

	this.shoes_2 = new lib.shoes_2_1_mc();
	this.shoes_2.setTransform(117.5,150.5);

	this.bottom_3 = new lib.bottom_3_1_mc();
	this.bottom_3.setTransform(0,-50);

	this.bottom_2 = new lib.bottom_2_1_mc();
	this.bottom_2.setTransform(110,-50);

	this.top_6 = new lib.top_6_1_mc();
	this.top_6.setTransform(0,-210);

	this.top_1 = new lib.top_1_1_mc();
	this.top_1.setTransform(-120,-210);

	this.top_4 = new lib.top_4_1_mc();
	this.top_4.setTransform(120,-210);

	this.bottom_5 = new lib.bottom_5_1_mc();
	this.bottom_5.setTransform(110,-50);

	this.bottom_8 = new lib.bottom_8_1_mc();
	this.bottom_8.setTransform(0,-50);

	this.bottom_4 = new lib.bottom_4_1_mc();
	this.bottom_4.setTransform(-110,-50);

	this.shoes_4 = new lib.shoes_4_1_mc();
	this.shoes_4.setTransform(0,153.2);

	this.shoes_5 = new lib.shoes_5_1_mc();
	this.shoes_5.setTransform(120,156.9);

	this.shoes_3 = new lib.shoes_3_1_mc();
	this.shoes_3.setTransform(-120,158.7);

	this.bottom_6 = new lib.bottom_6_1_mc();
	this.bottom_6.setTransform(70,-50);

	this.bottom_1 = new lib.bottom_1_1_mc();
	this.bottom_1.setTransform(-70,-50);

	this.top_8 = new lib.top_8_1_mc();
	this.top_8.setTransform(90,-210);

	this.top_7 = new lib.top_7_1_mc();
	this.top_7.setTransform(-90,-210);

	this.shoes_1 = new lib.shoes_1_1_mc();
	this.shoes_1.setTransform(-78.5,148.3);

	this.jacket_4 = new lib.jacket_4_1_mc();
	this.jacket_4.setTransform(90,-210);

	this.jacket_3 = new lib.jacket_3_1_mc();
	this.jacket_3.setTransform(-90,-210);

	this.jacket_2 = new lib.jacket_2_1_mc();
	this.jacket_2.setTransform(90,-50);

	this.jacket_1 = new lib.jacket_1_1_mc();
	this.jacket_1.setTransform(-90,-50);

	this.jacket_8 = new lib.jacket_8_1_mc();
	this.jacket_8.setTransform(-90,-210);

	this.jacket_7 = new lib.jacket_7_1_mc();
	this.jacket_7.setTransform(-90,-50);

	this.jacket_6 = new lib.jacket_6_1_mc();
	this.jacket_6.setTransform(90,-210);

	this.jacket_5 = new lib.jacket_5_1_mc();
	this.jacket_5.setTransform(90,-50);

	this.stockings_1 = new lib.stockings_1_1_mc();
	this.stockings_1.setTransform(-97,126.9);

	this.scarf_1 = new lib.scarf_1_1_mc();
	this.scarf_1.setTransform(-50,14);

	this.accessory_2 = new lib.accessory_2_1_mc();
	this.accessory_2.setTransform(51.2,23.4);

	this.accessory_1 = new lib.accessory_1_1_mc();
	this.accessory_1.setTransform(119.7,89.3);

	this.glasses_1 = new lib.glasses_1_1_mc();
	this.glasses_1.setTransform(-80.6,-116.6);

	this.headdress_1 = new lib.headdress_1_1_mc();
	this.headdress_1.setTransform(90.4,-122.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bottom_2},{t:this.bottom_3},{t:this.shoes_2},{t:this.bottom_7},{t:this.shoes_6},{t:this.top_5},{t:this.top_2},{t:this.top_3}]}).to({state:[{t:this.bottom_4},{t:this.bottom_8},{t:this.bottom_5},{t:this.top_4},{t:this.top_1},{t:this.top_6}]},1).to({state:[{t:this.top_7},{t:this.top_8},{t:this.bottom_1},{t:this.bottom_6},{t:this.shoes_3},{t:this.shoes_5},{t:this.shoes_4}]},1).to({state:[{t:this.jacket_1},{t:this.jacket_2},{t:this.jacket_3},{t:this.jacket_4},{t:this.shoes_1}]},1).to({state:[{t:this.jacket_5},{t:this.jacket_6},{t:this.jacket_7},{t:this.jacket_8}]},1).to({state:[{t:this.headdress_1},{t:this.glasses_1},{t:this.accessory_1},{t:this.accessory_2},{t:this.scarf_1},{t:this.stockings_1}]},1).wait(1));

	// decor
	this.instance = new lib.pipe_mc();
	this.instance.setTransform(0,-40);

	this.instance_1 = new lib.pipe_mc();
	this.instance_1.setTransform(0,-200);

	this.instance_2 = new lib.shelf_mc();
	this.instance_2.setTransform(0,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_2},{t:this.instance}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.4,-215.5,418.4,402);
p.frameBounds = [rect, new cjs.Rectangle(-199.1,-217.5,432.4,378.4), new cjs.Rectangle(-212.4,-215,416.4,399.5), new cjs.Rectangle(-210,-220,401.4,397), new cjs.Rectangle(-210,-220,403.1,346), new cjs.Rectangle(-210,-185.9,422,372.7)];


(lib.check_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_0_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.check_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-33.3,-33.3,66.7,66.7)];


(lib.bodyDressupPanel_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_3
	this.hero_3 = new lib.closet3();

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-191,-215.7,402.9,399.6);
p.frameBounds = [rect];


(lib.bodyDressupPanel_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_3
	this.hero_3 = new lib.makeup_closet3();
	this.hero_3.setTransform(121,181.4,1,1,0,0,0,121,181.4);

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105,-156,276,332);
p.frameBounds = [rect];


(lib.bodyDressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.closet2();

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-207.6,-214.5,405.5,398.5);
p.frameBounds = [rect];


(lib.bodyDressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.makeup_closet2();
	this.hero_2.setTransform(121,181.4,1,1,0,0,0,121,181.4);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105,-156,276,332);
p.frameBounds = [rect];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet1();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.4,-215.5,418.4,402);
p.frameBounds = [rect];


(lib.bodyDressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.makeup_closet();
	this.hero_1.setTransform(121,181.4,1,1,0,0,0,121,181.4);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-105,-156,276,332);
p.frameBounds = [rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-610,1200,1820);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_1_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.prev_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(1.4,0,0.833,0.833,0,0,180,-1.6,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-176.7,-125,226.8,250);
p.frameBounds = [rect];


(lib.next_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-1.3,0,0.833,0.833,0,0,0,-1.6,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-125,226.8,250);
p.frameBounds = [rect];


(lib.next_2_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_2_2_mc();
	this.instance.setTransform(0,0,0.962,0.961);

	this.instance_1 = new lib.next_1_2_mc();

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AugIlQiFABheheQheheAAiEIAAnLQAAiEBeheQBehdCFAAIdBAAQCFAABdBdQBeBeABCEIAAHLQgBCEheBeQhdBeiFgBg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.962,scaleY:0.961,alpha:0.801}}]},1).to({state:[{t:this.shape}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-57.7,250,115.4);
p.frameBounds = [rect, new cjs.Rectangle(-130,-60,260,120), new cjs.Rectangle(-125,-57.7,250,115.4), new cjs.Rectangle(-125,-55,250,110)];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_2_2_mc();
	this.instance.setTransform(9.4,-16.6,0.841,0.841,0,0,0,48,48);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.9,-66.6,160.1,145.6);
p.frameBounds = [rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(-82.9,0,0.553,0.553,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.58,scaleY:0.58,x:-86.8},0).wait(1).to({scaleX:0.55,scaleY:0.55,x:-82.9,alpha:0.801},0).wait(1).to({scaleX:0.58,scaleY:0.58,x:-86.8,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270.7,-140.3,375.8,280.6);
p.frameBounds = [rect, new cjs.Rectangle(-283.6,-146.9,393.6,293.9), new cjs.Rectangle(-270.7,-140.3,375.8,280.6), new cjs.Rectangle(-283.6,-146.9,393.6,293.9)];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.play_mc = new lib.preloader_13_mc();
	this.play_mc.setTransform(400,460);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_8_mc();
	this.indicator_mc.setTransform(400,460);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// animation
	this.animation_mc = new lib.preloader_20_mc();
	this.animation_mc.setTransform(400,250);

	this.timeline.addTween(cjs.Tween.get(this.animation_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_17_mc();
	this.bg_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,601.4);
p.frameBounds = [rect];


(lib.set_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(35.2,25.1,0.5,0.5,0,0,0,0.3,0.2);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.set_4_img();
	this.instance.setTransform(-48.6,-48.1,0.69,0.688);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnyHzIAAvmIPmAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,115,105);
p.frameBounds = [rect];


(lib.set_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(35.2,32.1,0.5,0.5,0,0,0,0.3,0.2);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.set_3_img();
	this.instance.setTransform(-50,-50,0.84,0.84);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ao+I/IAAx9IR9AAIAAR9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.5,-57.5,122.5,119.5);
p.frameBounds = [rect];


(lib.set_3_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(40.2,40.1,0.5,0.5,0,0,0,0.3,0.2);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.set_3_5_img();
	this.instance.setTransform(-62,-64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-64,132,134);
p.frameBounds = [rect];


(lib.set_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(50.2,15.1,0.5,0.5,0,0,0,0.3,0.2);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.set_2_img();
	this.instance.setTransform(-68,-52.2,0.698,0.696);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7IlIAAxJIV3AAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-55,150,110);
p.frameBounds = [rect];


(lib.set_2_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(40.2,40.1,0.5,0.5,0,0,0,0.3,0.2);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.set_2_5_img();
	this.instance.setTransform(-62,-64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-64,132,134);
p.frameBounds = [rect];


(lib.set_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(10.2,30.1,0.5,0.5,0,0,0,0.3,0.2);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.set_1_img();
	this.instance.setTransform(-28.5,-62.6,0.628,0.626);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aj5JYIAAyvIHzAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-28.5,-62.6,68.6,125.3);
p.frameBounds = [rect];


(lib.set_1_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(40.2,40.1,0.5,0.5,0,0,0,0.3,0.2);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// graph
	this.instance = new lib.set_1_5_img();
	this.instance.setTransform(-62,-64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-64,132,134);
p.frameBounds = [rect];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logo_1_mc();
	this.logo_btn.setTransform(90.1,50.2,0.421,0.421,0,0,0,0.1,0.4);
	this.logo_btn.cache(-192,-92,384,184);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();
	this.heroes_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_54 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(54).call(this.frame_54).wait(1));

	// location_6
	this.location_6 = new lib.location_6_mc();
	this.location_6.setTransform(260,130,0.929,0.929);
	this.location_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_6).wait(39).to({y:500,alpha:1},0).to({y:130},15).wait(1));

	// location_5
	this.location_5 = new lib.location_5_mc();
	this.location_5.setTransform(260,-130,0.929,0.929);
	this.location_5.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_5).wait(39).to({y:-500,alpha:1},0).to({y:-130},15).wait(1));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(0,130,0.929,0.929);
	this.location_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(29).to({y:500,alpha:1},0).to({y:130},15).wait(11));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(0,-130,0.929,0.929);
	this.location_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(29).to({y:-500,alpha:1},0).to({y:-130},15).wait(11));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(-260,130,0.929,0.929);
	this.location_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(19).to({y:500,alpha:1},0).to({y:130},15).wait(21));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-260,-130,0.929,0.929);
	this.location_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(19).to({y:-500,alpha:1},0).to({y:-130},15).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-390,-260,780,520);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-390,-630,780,1260), new cjs.Rectangle(-389.9,-605.3,779.9,1210.7), new cjs.Rectangle(-389.9,-580.6,779.9,1161.3), new cjs.Rectangle(-389.9,-555.9,779.9,1112), new cjs.Rectangle(-389.9,-531.3,779.9,1062.7), new cjs.Rectangle(-389.9,-506.6,779.9,1013.3), new cjs.Rectangle(-389.9,-481.9,779.9,964), new cjs.Rectangle(-389.9,-457.3,779.9,914.7), new cjs.Rectangle(-389.9,-432.6,779.9,865.3), new cjs.Rectangle(-389.9,-407.9,779.9,816), new cjs.Rectangle(-389.9,-630,779.9,1260), new cjs.Rectangle(-389.9,-605.3,779.9,1210.7), new cjs.Rectangle(-389.9,-580.6,779.9,1161.3), new cjs.Rectangle(-389.9,-555.9,779.9,1112), new cjs.Rectangle(-389.9,-531.3,779.9,1062.7), new cjs.Rectangle(-390,-506.6,780,1013.3), new cjs.Rectangle(-390,-481.9,780,964), new cjs.Rectangle(-390,-457.3,780,914.7), new cjs.Rectangle(-390,-432.6,780,865.3), new cjs.Rectangle(-390,-407.9,780,816), new cjs.Rectangle(-390,-630,780,1260), new cjs.Rectangle(-390,-605.3,780,1210.7), new cjs.Rectangle(-390,-580.6,780,1161.3), new cjs.Rectangle(-390,-555.9,780,1112), new cjs.Rectangle(-390,-531.3,780,1062.7), new cjs.Rectangle(-390,-506.6,780,1013.3), new cjs.Rectangle(-390,-481.9,780,964), new cjs.Rectangle(-390,-457.3,780,914.7), new cjs.Rectangle(-390,-432.6,780,865.3), new cjs.Rectangle(-390,-407.9,780,816), new cjs.Rectangle(-390,-383.3,780,766.7), new cjs.Rectangle(-390,-358.6,780,717.3), new cjs.Rectangle(-390,-333.9,780,668), new cjs.Rectangle(-390,-309.3,780,618.7), new cjs.Rectangle(-390,-284.6,780,569.3), new cjs.Rectangle(-390,-260,780,520)];


(lib.indicator_part_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_part_1_mc();
	this.indicator_mc.setTransform(-180,-16);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_6_mc();
	this.instance.cache(-202,-32,404,64);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-68,400,98);
p.frameBounds = [rect];


(lib.dressupPanel_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_6 = new lib.set_0_mc();
	this.set_6.setTransform(0,-400);

	this.next_mc = new lib.next_nav_mc();
	this.next_mc.setTransform(190,-40,0.889,0.889);

	this.prev_mc = new lib.prev_nav_mc();
	this.prev_mc.setTransform(-190,-40,0.889,0.889);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_6}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_6_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-347.1,-450,694.3,720);
p.frameBounds = [rect];


(lib.dressupPanel_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_5 = new lib.set_3_5_mc();
	this.set_5.setTransform(348,208);

	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(-131,205);

	this.set_2 = new lib.set_2_mc();
	this.set_2.setTransform(-21,232);

	this.set_3 = new lib.set_3_mc();
	this.set_3.setTransform(115,226);

	this.set_4 = new lib.set_4_mc();
	this.set_4.setTransform(227,226);

	this.next_mc = new lib.next_nav_mc();
	this.next_mc.setTransform(50,-350);

	this.prev_mc = new lib.prev_nav_mc();
	this.prev_mc.setTransform(-50,-350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_4},{t:this.set_3},{t:this.set_2},{t:this.set_1},{t:this.set_5}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(220,275);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_5_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-380,-475,1200,796.5);
p.frameBounds = [rect];


(lib.dressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_6 = new lib.set_0_mc();
	this.set_6.setTransform(0,-400);

	this.next_mc = new lib.next_nav_mc();
	this.next_mc.setTransform(190,-40,0.889,0.889);

	this.prev_mc = new lib.prev_nav_mc();
	this.prev_mc.setTransform(-190,-40,0.889,0.889);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_6}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-347.1,-450,694.3,720);
p.frameBounds = [rect];


(lib.dressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_5 = new lib.set_2_5_mc();
	this.set_5.setTransform(348,208);

	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(-131,205);

	this.set_2 = new lib.set_2_mc();
	this.set_2.setTransform(-21,232);

	this.set_3 = new lib.set_3_mc();
	this.set_3.setTransform(115,226);

	this.set_4 = new lib.set_4_mc();
	this.set_4.setTransform(227,226);

	this.next_mc = new lib.next_nav_mc();
	this.next_mc.setTransform(50,-350);

	this.prev_mc = new lib.prev_nav_mc();
	this.prev_mc.setTransform(-50,-350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_4},{t:this.set_3},{t:this.set_2},{t:this.set_1},{t:this.set_5}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(220,275);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-380,-475,1200,796.5);
p.frameBounds = [rect];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_6 = new lib.set_0_mc();
	this.set_6.setTransform(0,-400);

	this.next_mc = new lib.next_nav_mc();
	this.next_mc.setTransform(190,-40,0.889,0.889);

	this.prev_mc = new lib.prev_nav_mc();
	this.prev_mc.setTransform(-190,-40,0.889,0.889);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_6}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-347.1,-450,694.3,720);
p.frameBounds = [rect];


(lib.dressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.set_1 = new lib.set_1_mc();
	this.set_1.setTransform(-131,205);

	this.set_2 = new lib.set_2_mc();
	this.set_2.setTransform(-21,232);

	this.set_3 = new lib.set_3_mc();
	this.set_3.setTransform(115,226);

	this.set_4 = new lib.set_4_mc();
	this.set_4.setTransform(227,226);

	this.set_5 = new lib.set_1_5_mc();
	this.set_5.setTransform(348,208);

	this.next_mc = new lib.next_nav_mc();
	this.next_mc.setTransform(50,-350);

	this.prev_mc = new lib.prev_nav_mc();
	this.prev_mc.setTransform(-50,-350);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.prev_mc},{t:this.next_mc},{t:this.set_5},{t:this.set_4},{t:this.set_3},{t:this.set_2},{t:this.set_1}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(220,275);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-380,-475,1200,796.5);
p.frameBounds = [rect];


(lib.moreGames_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_2_mc();

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Ap7J8QkIkHAAl1QAAl0EIkIQEHkGF0gBQF1ABEHEGQEIEIAAF0QAAF1kIEHQkHEHl1ABQl0gBkHkHg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.shape}]},3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84.9,-66.6,160.1,145.6);
p.frameBounds = [rect, rect, rect, new cjs.Rectangle(-90,-90,180,180)];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(400,470);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(400,545,0.8,0.8);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(760,-40);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instruction_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this._moreGames_btn},{t:this.logo_btn},{t:this.moreGames_btn},{t:this.credits_btn},{t:this.play_btn}]}).wait(1));

	// title
	this.instance = new lib.title_mc();
	this.instance.setTransform(630.1,120.1,0.895,0.895,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.shadow_decor_mc();
	this.instance_1.setTransform(400,500,1,1,0,0,0,600,100);
	this.instance_1.alpha = 0.012;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// heroes
	this.instance_2 = new lib.heroes_0_mc();
	this.instance_2.setTransform(388.5,280.7,1,1,0,0,0,388.5,280.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// bg
	this.instance_3 = new lib.bg0();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-76.9,1200,1055.9);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(25.1,50.1,0.5,0.5,0,0,0,-149.9,0.1);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,800,0.874,0.874);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,-50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(700,35);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.logo_btn},{t:this._moreGames_btn},{t:this.moreGames_btn},{t:this.instance}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance_1 = new lib.shadow_decor_mc();
	this.instance_1.setTransform(400,500,1,1,0,0,0,600,100);
	this.instance_1.alpha = 0.012;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.bg0();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-176.9,1200,1045.9);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(25,50.1,0.5,0.5,0,0,0,-150,0.1);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(650,550);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.playAgain_btn = new lib.play_again_btn();
	this.playAgain_btn.setTransform(150,550);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.play_again_btn(), 3);

	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(400,900,0.8,0.8);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.next_mc = new lib.next_nav_mc();
	this.next_mc.setTransform(460,550);

	this.prev_mc = new lib.prev_nav_mc();
	this.prev_mc.setTransform(340,550);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100.2,-49.9,0.905,0.904,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.2,-199.9,0.808,0.807,0,0,0,0.2,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(700,35);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,35);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400.1,-69.9,0.808,0.807,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this._moreGames_btn},{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.next_btn},{t:this.logo_btn},{t:this.prev_mc},{t:this.next_mc},{t:this.moreGames_btn},{t:this.facebook_btn},{t:this.playAgain_btn},{t:this.photo_btn},{t:this.instance}]}).wait(1));

	// freeGames
	this.freeGames_mc = new lib.free_games_mc();
	this.freeGames_mc.setTransform(300,620);

	this.timeline.addTween(cjs.Tween.get(this.freeGames_mc).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(600,-300);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(200,-300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance_1 = new lib.shadow_decor_mc();
	this.instance_1.setTransform(400,500,1,1,0,0,0,600,100);
	this.instance_1.alpha = 0.398;
	this.instance_1.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-490,1200,1425.9);
p.frameBounds = [rect];


(lib.quest_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_6_mc();
	this.dressupPanel_1_mc.setTransform(570,320);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_3 = new lib.hero3();
	this.hero_3.setTransform(546.9,314.7,0.64,0.64,0,0,0,102.9,288.4);

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(10.9,-261.3,906.3,851.4);
p.frameBounds = [rect];


(lib.quest_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_5_mc();
	this.dressupPanel_1_mc.setTransform(180,280);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_3 = new lib.hero3();
	this.hero_3.setTransform(1071,393.3,1,1,0,0,0,103,288.3);

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1068.3);
p.frameBounds = [rect];


(lib.quest_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_4_mc();
	this.dressupPanel_1_mc.setTransform(570,320);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_2 = new lib.hero2();
	this.hero_2.setTransform(297.9,456.7,0.566,0.566,0,0,0,369.3,277.1);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(88.5,-261.3,828.7,851.4);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_3_mc();
	this.dressupPanel_1_mc.setTransform(180,280);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_2 = new lib.hero2();
	this.hero_2.setTransform(697.4,617.1,1,1,0,0,0,369.4,277.1);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1072.1);
p.frameBounds = [rect];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_1_mc.setTransform(570,320);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_1 = new lib.hero1();
	this.hero_1.setTransform(461.9,334.9,0.572,0.572,0,0,0,102.9,288.4);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(42.7,-261.3,874.5,851.4);
p.frameBounds = [rect];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(450,-60);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(350,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.hint_mc = new lib.hint_rub_0_mc();
	this.hint_mc.setTransform(400,-200);

	this.indicator_mc = new lib.indicator_part_4_mc();
	this.indicator_mc.setTransform(400,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.hint_mc}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_1_mc.setTransform(180,280);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_1 = new lib.hero1();
	this.hero_1.setTransform(987,398.4,1,1,0,0,0,103,288.4);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1066.3);
p.frameBounds = [rect];


(lib.LocationScreen_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(25.1,50.1,0.5,0.5,0,0,0,-149.9,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(575,550,0.88,0.88);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900,0.874,0.874);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,-50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(700,35);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.logo_btn},{t:this._moreGames_btn},{t:this.skip_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.instance}]}).wait(1));

	// body
	this.body_mc = new lib.quest_6_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.bg0();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1230.3);
p.frameBounds = [rect];


(lib.LocationScreen_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(25.1,50.1,0.5,0.5,0,0,0,-149.9,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(690,500,0.88,0.88);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900,0.936,0.936);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,-50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(700,35);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.logo_btn},{t:this._moreGames_btn},{t:this.skip_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.instance}]}).wait(1));

	// body
	this.body_mc = new lib.quest_5_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.bg0();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1235.2);
p.frameBounds = [rect];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(25.1,50.1,0.5,0.5,0,0,0,-149.9,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(575,550,0.88,0.88);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900,0.874,0.874);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,-50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(700,35);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.logo_btn},{t:this._moreGames_btn},{t:this.skip_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.instance}]}).wait(1));

	// body
	this.body_mc = new lib.quest_4_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.bg0();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1230.3);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(25.1,50.1,0.5,0.5,0,0,0,-149.9,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(690,500,0.88,0.88);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900,0.936,0.936);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,-50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(700,35);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.logo_btn},{t:this._moreGames_btn},{t:this.skip_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.instance}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.bg0();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1235.2);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(25.1,50.1,0.5,0.5,0,0,0,-149.9,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(575,550,0.88,0.88);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900,0.874,0.874);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,-50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(700,35);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.logo_btn},{t:this._moreGames_btn},{t:this.skip_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.instance}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.bg0();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1230.3);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_2_mc();
	this.instance.setTransform(25.1,50.1,0.5,0.5,0,0,0,-149.9,0.1);

	this.next_btn = new lib.next_2_btn();
	this.next_btn.setTransform(690,500,0.88,0.88);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_2_btn(), 3);

	this.moreGames_btn = new lib.moreGames_btn();
	this.moreGames_btn.setTransform(400,900,0.936,0.936);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.moreGames_btn(), 3);

	this.skip_btn = new lib.skip_btn();
	this.skip_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.skip_btn, 0, 1, 2, false, new lib.skip_btn(), 3);

	this._moreGames_btn = new lib.more_games_btn();
	this._moreGames_btn.setTransform(400,700);
	new cjs.ButtonHelper(this._moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(100,-50,0.905,0.905);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(700,35);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(765,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.logo_btn},{t:this._moreGames_btn},{t:this.skip_btn},{t:this.moreGames_btn},{t:this.next_btn},{t:this.instance}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();
	this.body_mc.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.bg0();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-261.3,1200,1235.2);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "32px 'Arial'", "#FF0000");
	this.text.lineHeight = 38;
	this.text.lineWidth = 123;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();
	this.instance.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_1 = new lib.CopyrightScreen();
	this.instance_1.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_2 = new lib.WelcomeScreen();
	this.instance_2.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_3 = new lib.SelectionScreen();
	this.instance_3.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_4 = new lib.LocationScreen_1();
	this.instance_4.setTransform(-0.4,0.8,1,1,0,0,0,-0.4,0.8);

	this.instance_5 = new lib.LocationScreen_2();

	this.instance_6 = new lib.LocationScreen_3();

	this.instance_7 = new lib.LocationScreen_4();

	this.instance_8 = new lib.LocationScreen_5();
	this.instance_8.setTransform(1.3,0.8,1,1,0,0,0,1.3,0.8);

	this.instance_9 = new lib.LocationScreen_6();

	this.redirect_mc = new lib.RedirectScreen();

	this.instance_10 = new lib.ResultScreen();

	this.instance_11 = new lib.InstructionScreen();
	this.instance_11.setTransform(400,300,1,1,0,0,0,400,300);

	this.instance_12 = new lib.TrackMove();
	this.instance_12.setTransform(361.4,68.4);

	this.instance_13 = new lib.Cursor();
	this.instance_13.setTransform(257.2,68.7);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(158.7,69.2);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(65.7,69.2);

	this.instance_14 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.redirect_mc}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_13},{t:this.instance_12}]},1).to({state:[{t:this.instance_14}]},1).to({state:[]},1).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,127,39.8);
p.frameBounds = [rect, new cjs.Rectangle(-200,0,1200,601.4), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,-76.9,1200,1055.9), new cjs.Rectangle(-200,-176.9,1200,1045.9), new cjs.Rectangle(-200,-261.3,1200,1235.2), new cjs.Rectangle(-200,-261.3,1200,1230.3), new cjs.Rectangle(-200,-261.3,1200,1235.2), new cjs.Rectangle(-200,-261.3,1200,1230.3), new cjs.Rectangle(-200,-261.3,1200,1235.2), new cjs.Rectangle(-200,-261.3,1200,1230.3), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-200,-490,1200,1424.1), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(30.7,18.4,380.7,100), new cjs.Rectangle(-200,-610,1200,1820), rect=null, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,127,39.8);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;