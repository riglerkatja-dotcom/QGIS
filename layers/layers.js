var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_sole_vrtci_zdruzeno_TM_1 = new ol.format.GeoJSON();
var features_sole_vrtci_zdruzeno_TM_1 = format_sole_vrtci_zdruzeno_TM_1.readFeatures(json_sole_vrtci_zdruzeno_TM_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sole_vrtci_zdruzeno_TM_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sole_vrtci_zdruzeno_TM_1.addFeatures(features_sole_vrtci_zdruzeno_TM_1);
var lyr_sole_vrtci_zdruzeno_TM_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sole_vrtci_zdruzeno_TM_1, 
                style: style_sole_vrtci_zdruzeno_TM_1,
                popuplayertitle: 'sole_vrtci_zdruzeno_TM',
                interactive: true,
                title: '<img src="styles/legend/sole_vrtci_zdruzeno_TM_1.png" /> sole_vrtci_zdruzeno_TM'
            });
var format_Toka_2 = new ol.format.GeoJSON();
var features_Toka_2 = format_Toka_2.readFeatures(json_Toka_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Toka_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Toka_2.addFeatures(features_Toka_2);
var lyr_Toka_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Toka_2, 
                style: style_Toka_2,
                popuplayertitle: 'Točka',
                interactive: true,
                title: '<img src="styles/legend/Toka_2.png" /> Točka'
            });
var format_Linija_3 = new ol.format.GeoJSON();
var features_Linija_3 = format_Linija_3.readFeatures(json_Linija_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Linija_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Linija_3.addFeatures(features_Linija_3);
var lyr_Linija_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Linija_3, 
                style: style_Linija_3,
                popuplayertitle: 'Linija',
                interactive: true,
                title: '<img src="styles/legend/Linija_3.png" /> Linija'
            });
var format_Poligon_4 = new ol.format.GeoJSON();
var features_Poligon_4 = format_Poligon_4.readFeatures(json_Poligon_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Poligon_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Poligon_4.addFeatures(features_Poligon_4);
var lyr_Poligon_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Poligon_4, 
                style: style_Poligon_4,
                popuplayertitle: 'Poligon',
                interactive: true,
                title: '<img src="styles/legend/Poligon_4.png" /> Poligon'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_sole_vrtci_zdruzeno_TM_1.setVisible(true);lyr_Toka_2.setVisible(true);lyr_Linija_3.setVisible(true);lyr_Poligon_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_sole_vrtci_zdruzeno_TM_1,lyr_Toka_2,lyr_Linija_3,lyr_Poligon_4];
lyr_sole_vrtci_zdruzeno_TM_1.set('fieldAliases', {'id': 'id', 'naziv': 'naziv', 'dejavnost': 'dejavnost', 'naslov': 'naslov', 'idsku': 'idsku', });
lyr_Toka_2.set('fieldAliases', {'označitev': 'označitev', 'Točka': 'Točka', });
lyr_Linija_3.set('fieldAliases', {'Šifra Linije': 'Šifra Linije', 'Povezava med vrtci': 'Povezava med vrtci', });
lyr_Poligon_4.set('fieldAliases', {'šifra območja': 'šifra območja', 'območje vrtca': 'območje vrtca', });
lyr_sole_vrtci_zdruzeno_TM_1.set('fieldImages', {'id': 'TextEdit', 'naziv': 'TextEdit', 'dejavnost': 'TextEdit', 'naslov': 'TextEdit', 'idsku': 'TextEdit', });
lyr_Toka_2.set('fieldImages', {'označitev': 'TextEdit', 'Točka': 'TextEdit', });
lyr_Linija_3.set('fieldImages', {'Šifra Linije': 'TextEdit', 'Povezava med vrtci': 'TextEdit', });
lyr_Poligon_4.set('fieldImages', {'šifra območja': 'TextEdit', 'območje vrtca': 'TextEdit', });
lyr_sole_vrtci_zdruzeno_TM_1.set('fieldLabels', {'id': 'no label', 'naziv': 'no label', 'dejavnost': 'no label', 'naslov': 'no label', 'idsku': 'no label', });
lyr_Toka_2.set('fieldLabels', {'označitev': 'no label', 'Točka': 'no label', });
lyr_Linija_3.set('fieldLabels', {'Šifra Linije': 'no label', 'Povezava med vrtci': 'no label', });
lyr_Poligon_4.set('fieldLabels', {'šifra območja': 'no label', 'območje vrtca': 'no label', });
lyr_Poligon_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});