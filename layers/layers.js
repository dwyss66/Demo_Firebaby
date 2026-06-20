ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4979").setExtent([-71.632297, -42.314789, -70.902683, -41.691592]);
var wms_layers = [];

var lyr_DigitalElevationModel_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Digital Elevation Model<br />\
    <img src="styles/legend/DigitalElevationModel_0_0.png" /> <= 600<br />\
    <img src="styles/legend/DigitalElevationModel_0_1.png" /> 600 - 1000<br />\
    <img src="styles/legend/DigitalElevationModel_0_2.png" /> 1000 - 1500<br />\
    <img src="styles/legend/DigitalElevationModel_0_3.png" /> 1500 - 1900<br />\
    <img src="styles/legend/DigitalElevationModel_0_4.png" /> > 1900<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DigitalElevationModel_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-7974047.041128, -5208219.605994, -7892876.579091, -5114924.627499]
        })
    });
var format_ContourLines200m_1 = new ol.format.GeoJSON();
var features_ContourLines200m_1 = format_ContourLines200m_1.readFeatures(json_ContourLines200m_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4979'});
var jsonSource_ContourLines200m_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ContourLines200m_1.addFeatures(features_ContourLines200m_1);
var lyr_ContourLines200m_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ContourLines200m_1, 
                style: style_ContourLines200m_1,
                popuplayertitle: 'Contour Lines 200m',
                interactive: true,
                title: '<img src="styles/legend/ContourLines200m_1.png" /> Contour Lines 200m'
            });
var format_BurnDate_2 = new ol.format.GeoJSON();
var features_BurnDate_2 = format_BurnDate_2.readFeatures(json_BurnDate_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4979'});
var jsonSource_BurnDate_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BurnDate_2.addFeatures(features_BurnDate_2);
var lyr_BurnDate_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BurnDate_2, 
                style: style_BurnDate_2,
                popuplayertitle: 'Burn Date',
                interactive: true,
    title: 'Burn Date<br />\
    <img src="styles/legend/BurnDate_2_0.png" /> 15,00000000<br />\
    <img src="styles/legend/BurnDate_2_1.png" /> 17,00000000<br />\
    <img src="styles/legend/BurnDate_2_2.png" /> 18,00000000<br />\
    <img src="styles/legend/BurnDate_2_3.png" /> 19,00000000<br />\
    <img src="styles/legend/BurnDate_2_4.png" /> 20,00000000<br />\
    <img src="styles/legend/BurnDate_2_5.png" /> 21,00000000<br />\
    <img src="styles/legend/BurnDate_2_6.png" /> 23,00000000<br />\
    <img src="styles/legend/BurnDate_2_7.png" /> 24,00000000<br />\
    <img src="styles/legend/BurnDate_2_8.png" /> 25,00000000<br />\
    <img src="styles/legend/BurnDate_2_9.png" /> 26,00000000<br />\
    <img src="styles/legend/BurnDate_2_10.png" /> 27,00000000<br />\
    <img src="styles/legend/BurnDate_2_11.png" /> 28,00000000<br />\
    <img src="styles/legend/BurnDate_2_12.png" /> 30,00000000<br />\
    <img src="styles/legend/BurnDate_2_13.png" /> 31,00000000<br />\
    <img src="styles/legend/BurnDate_2_14.png" /> 32,00000000<br />\
    <img src="styles/legend/BurnDate_2_15.png" /> 33,00000000<br />\
    <img src="styles/legend/BurnDate_2_16.png" /> 34,00000000<br />\
    <img src="styles/legend/BurnDate_2_17.png" /> 35,00000000<br />\
    <img src="styles/legend/BurnDate_2_18.png" /> 36,00000000<br />\
    <img src="styles/legend/BurnDate_2_19.png" /> 37,00000000<br />\
    <img src="styles/legend/BurnDate_2_20.png" /> 38,00000000<br />\
    <img src="styles/legend/BurnDate_2_21.png" /> 41,00000000<br />\
    <img src="styles/legend/BurnDate_2_22.png" /> 44,00000000<br />\
    <img src="styles/legend/BurnDate_2_23.png" /> 45,00000000<br />\
    <img src="styles/legend/BurnDate_2_24.png" /> 46,00000000<br />\
    <img src="styles/legend/BurnDate_2_25.png" /> 47,00000000<br />\
    <img src="styles/legend/BurnDate_2_26.png" /> 65,00000000<br />\
    <img src="styles/legend/BurnDate_2_27.png" /> 66,00000000<br />\
    <img src="styles/legend/BurnDate_2_28.png" /> 67,00000000<br />\
    <img src="styles/legend/BurnDate_2_29.png" /> 68,00000000<br />\
    <img src="styles/legend/BurnDate_2_30.png" /> 69,00000000<br />\
    <img src="styles/legend/BurnDate_2_31.png" /> 70,00000000<br />\
    <img src="styles/legend/BurnDate_2_32.png" /> 71,00000000<br />\
    <img src="styles/legend/BurnDate_2_33.png" /> 72,00000000<br />\
    <img src="styles/legend/BurnDate_2_34.png" /> 73,00000000<br />\
    <img src="styles/legend/BurnDate_2_35.png" /> 74,00000000<br />\
    <img src="styles/legend/BurnDate_2_36.png" /> 75,00000000<br />\
    <img src="styles/legend/BurnDate_2_37.png" /> 76,00000000<br />\
    <img src="styles/legend/BurnDate_2_38.png" /> 78,00000000<br />\
    <img src="styles/legend/BurnDate_2_39.png" /> 79,00000000<br />\
    <img src="styles/legend/BurnDate_2_40.png" /> 80,00000000<br />\
    <img src="styles/legend/BurnDate_2_41.png" /> 81,00000000<br />\
    <img src="styles/legend/BurnDate_2_42.png" /> <br />' });
var format_MODISActiveFires_3 = new ol.format.GeoJSON();
var features_MODISActiveFires_3 = format_MODISActiveFires_3.readFeatures(json_MODISActiveFires_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4979'});
var jsonSource_MODISActiveFires_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MODISActiveFires_3.addFeatures(features_MODISActiveFires_3);
var lyr_MODISActiveFires_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MODISActiveFires_3, 
                style: style_MODISActiveFires_3,
                popuplayertitle: 'MODIS Active Fires',
                interactive: true,
                title: '<img src="styles/legend/MODISActiveFires_3.png" /> MODIS Active Fires'
            });
var format_Rivers_4 = new ol.format.GeoJSON();
var features_Rivers_4 = format_Rivers_4.readFeatures(json_Rivers_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4979'});
var jsonSource_Rivers_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rivers_4.addFeatures(features_Rivers_4);
var lyr_Rivers_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rivers_4, 
                style: style_Rivers_4,
                popuplayertitle: 'Rivers',
                interactive: false,
                title: '<img src="styles/legend/Rivers_4.png" /> Rivers'
            });
var format_Roads_5 = new ol.format.GeoJSON();
var features_Roads_5 = format_Roads_5.readFeatures(json_Roads_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4979'});
var jsonSource_Roads_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_5.addFeatures(features_Roads_5);
var lyr_Roads_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_5, 
                style: style_Roads_5,
                popuplayertitle: 'Roads',
                interactive: false,
                title: '<img src="styles/legend/Roads_5.png" /> Roads'
            });
var format_Places_6 = new ol.format.GeoJSON();
var features_Places_6 = format_Places_6.readFeatures(json_Places_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4979'});
var jsonSource_Places_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Places_6.addFeatures(features_Places_6);
var lyr_Places_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Places_6, 
                style: style_Places_6,
                popuplayertitle: 'Places',
                interactive: false,
                title: '<img src="styles/legend/Places_6.png" /> Places'
            });
var format_AOI_7 = new ol.format.GeoJSON();
var features_AOI_7 = format_AOI_7.readFeatures(json_AOI_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4979'});
var jsonSource_AOI_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AOI_7.addFeatures(features_AOI_7);
var lyr_AOI_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AOI_7, 
                style: style_AOI_7,
                popuplayertitle: 'AOI',
                interactive: false,
                title: '<img src="styles/legend/AOI_7.png" /> AOI'
            });
var group_Administrative = new ol.layer.Group({
                                layers: [lyr_AOI_7,],
                                fold: 'open',
                                title: 'Administrative'});
var group_Topography = new ol.layer.Group({
                                layers: [lyr_Rivers_4,lyr_Roads_5,lyr_Places_6,],
                                fold: 'open',
                                title: 'Topography'});
var group_MODISActiveFires = new ol.layer.Group({
                                layers: [lyr_MODISActiveFires_3,],
                                fold: 'open',
                                title: 'MODIS Active Fires'});
var group_MODISBurntArea = new ol.layer.Group({
                                layers: [lyr_BurnDate_2,],
                                fold: 'close',
                                title: 'MODIS Burnt Area'});
var group_Multispectral = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Multispectral'});
var group_Indices = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Indices'});
var group_Elevation = new ol.layer.Group({
                                layers: [lyr_DigitalElevationModel_0,lyr_ContourLines200m_1,],
                                fold: 'open',
                                title: 'Elevation'});

lyr_DigitalElevationModel_0.setVisible(false);lyr_ContourLines200m_1.setVisible(true);lyr_BurnDate_2.setVisible(false);lyr_MODISActiveFires_3.setVisible(true);lyr_Rivers_4.setVisible(true);lyr_Roads_5.setVisible(true);lyr_Places_6.setVisible(true);lyr_AOI_7.setVisible(true);
var layersList = [group_Elevation,group_MODISBurntArea,group_MODISActiveFires,group_Topography,group_Administrative];
lyr_ContourLines200m_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ELEV': 'ELEV', });
lyr_BurnDate_2.set('fieldAliases', {'VALUE': 'VALUE', 'Diss': 'Diss', });
lyr_MODISActiveFires_3.set('fieldAliases', {'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'BRIGHTNESS': 'BRIGHTNESS', 'SCAN': 'SCAN', 'TRACK': 'TRACK', 'ACQ_DATE': 'ACQ_DATE', 'ACQ_TIME': 'ACQ_TIME', 'SATELLITE': 'SATELLITE', 'INSTRUMENT': 'INSTRUMENT', 'CONFIDENCE': 'CONFIDENCE', 'VERSION': 'VERSION', 'BRIGHT_T31': 'BRIGHT_T31', 'FRP': 'FRP', 'DAYNIGHT': 'DAYNIGHT', 'TYPE': 'TYPE', });
lyr_Rivers_4.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'width': 'width', 'name': 'name', });
lyr_Roads_5.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_Places_6.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'population': 'population', 'name': 'name', });
lyr_AOI_7.set('fieldAliases', {'id': 'id', });
lyr_ContourLines200m_1.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ELEV': 'TextEdit', });
lyr_BurnDate_2.set('fieldImages', {'VALUE': 'TextEdit', 'Diss': 'Range', });
lyr_MODISActiveFires_3.set('fieldImages', {'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'BRIGHTNESS': 'TextEdit', 'SCAN': 'TextEdit', 'TRACK': 'TextEdit', 'ACQ_DATE': 'DateTime', 'ACQ_TIME': 'TextEdit', 'SATELLITE': 'TextEdit', 'INSTRUMENT': 'TextEdit', 'CONFIDENCE': 'Range', 'VERSION': 'TextEdit', 'BRIGHT_T31': 'TextEdit', 'FRP': 'TextEdit', 'DAYNIGHT': 'TextEdit', 'TYPE': 'TextEdit', });
lyr_Rivers_4.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'width': 'Range', 'name': 'TextEdit', });
lyr_Roads_5.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'maxspeed': 'Range', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', });
lyr_Places_6.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'population': 'TextEdit', 'name': 'TextEdit', });
lyr_AOI_7.set('fieldImages', {'id': 'TextEdit', });
lyr_ContourLines200m_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ELEV': 'inline label - always visible', });
lyr_BurnDate_2.set('fieldLabels', {'VALUE': 'inline label - always visible', 'Diss': 'no label', });
lyr_MODISActiveFires_3.set('fieldLabels', {'LATITUDE': 'no label', 'LONGITUDE': 'no label', 'BRIGHTNESS': 'inline label - always visible', 'SCAN': 'no label', 'TRACK': 'no label', 'ACQ_DATE': 'inline label - always visible', 'ACQ_TIME': 'inline label - always visible', 'SATELLITE': 'no label', 'INSTRUMENT': 'no label', 'CONFIDENCE': 'inline label - always visible', 'VERSION': 'no label', 'BRIGHT_T31': 'no label', 'FRP': 'no label', 'DAYNIGHT': 'no label', 'TYPE': 'no label', });
lyr_Rivers_4.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'width': 'no label', 'name': 'no label', });
lyr_Roads_5.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_Places_6.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'population': 'no label', 'name': 'no label', });
lyr_AOI_7.set('fieldLabels', {'id': 'no label', });
lyr_AOI_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});