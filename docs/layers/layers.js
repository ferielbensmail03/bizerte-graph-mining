var wms_layers = [];

var format_DelegationsmedianroadtriptoBizertekm_0 = new ol.format.GeoJSON();
var features_DelegationsmedianroadtriptoBizertekm_0 = format_DelegationsmedianroadtriptoBizertekm_0.readFeatures(json_DelegationsmedianroadtriptoBizertekm_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DelegationsmedianroadtriptoBizertekm_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DelegationsmedianroadtriptoBizertekm_0.addFeatures(features_DelegationsmedianroadtriptoBizertekm_0);
var lyr_DelegationsmedianroadtriptoBizertekm_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DelegationsmedianroadtriptoBizertekm_0, 
                style: style_DelegationsmedianroadtriptoBizertekm_0,
                popuplayertitle: 'Delegations – median road trip to Bizerte (km)',
                interactive: true,
    title: 'Delegations – median road trip to Bizerte (km)<br />\
    <img src="styles/legend/DelegationsmedianroadtriptoBizertekm_0_0.png" /> 5,98 - 6,25<br />\
    <img src="styles/legend/DelegationsmedianroadtriptoBizertekm_0_1.png" /> 6,25 - 24,37<br />\
    <img src="styles/legend/DelegationsmedianroadtriptoBizertekm_0_2.png" /> 24,37 - 40,96<br />\
    <img src="styles/legend/DelegationsmedianroadtriptoBizertekm_0_3.png" /> 40,96 - 56,91<br />\
    <img src="styles/legend/DelegationsmedianroadtriptoBizertekm_0_4.png" /> 56,91 - 80,58<br />' });
var format_LACSspecialareanotadelegation_1 = new ol.format.GeoJSON();
var features_LACSspecialareanotadelegation_1 = format_LACSspecialareanotadelegation_1.readFeatures(json_LACSspecialareanotadelegation_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LACSspecialareanotadelegation_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LACSspecialareanotadelegation_1.addFeatures(features_LACSspecialareanotadelegation_1);
var lyr_LACSspecialareanotadelegation_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LACSspecialareanotadelegation_1, 
                style: style_LACSspecialareanotadelegation_1,
                popuplayertitle: 'LACS special area (not a delegation)',
                interactive: true,
                title: '<img src="styles/legend/LACSspecialareanotadelegation_1.png" /> LACS special area (not a delegation)'
            });
var format_Urbanzonesgaptonearestroadm_2 = new ol.format.GeoJSON();
var features_Urbanzonesgaptonearestroadm_2 = format_Urbanzonesgaptonearestroadm_2.readFeatures(json_Urbanzonesgaptonearestroadm_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Urbanzonesgaptonearestroadm_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Urbanzonesgaptonearestroadm_2.addFeatures(features_Urbanzonesgaptonearestroadm_2);
var lyr_Urbanzonesgaptonearestroadm_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Urbanzonesgaptonearestroadm_2, 
                style: style_Urbanzonesgaptonearestroadm_2,
                popuplayertitle: 'Urban zones – gap to nearest road (m)',
                interactive: true,
    title: 'Urban zones – gap to nearest road (m)<br />\
    <img src="styles/legend/Urbanzonesgaptonearestroadm_2_0.png" /> 707 - 1780<br />\
    <img src="styles/legend/Urbanzonesgaptonearestroadm_2_1.png" /> 383 - 707<br />\
    <img src="styles/legend/Urbanzonesgaptonearestroadm_2_2.png" /> 199 - 383<br />\
    <img src="styles/legend/Urbanzonesgaptonearestroadm_2_3.png" /> 74 - 199<br />\
    <img src="styles/legend/Urbanzonesgaptonearestroadm_2_4.png" /> 1 - 74<br />' });
var format_S5Interdelegationconnector_3 = new ol.format.GeoJSON();
var features_S5Interdelegationconnector_3 = format_S5Interdelegationconnector_3.readFeatures(json_S5Interdelegationconnector_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_S5Interdelegationconnector_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_S5Interdelegationconnector_3.addFeatures(features_S5Interdelegationconnector_3);
var lyr_S5Interdelegationconnector_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_S5Interdelegationconnector_3, 
                style: style_S5Interdelegationconnector_3,
                popuplayertitle: 'S5 – Inter-delegation connector',
                interactive: true,
                title: '<img src="styles/legend/S5Interdelegationconnector_3.png" /> S5 – Inter-delegation connector'
            });
var format_S4Lowclusteringzone_4 = new ol.format.GeoJSON();
var features_S4Lowclusteringzone_4 = format_S4Lowclusteringzone_4.readFeatures(json_S4Lowclusteringzone_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_S4Lowclusteringzone_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_S4Lowclusteringzone_4.addFeatures(features_S4Lowclusteringzone_4);
var lyr_S4Lowclusteringzone_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_S4Lowclusteringzone_4, 
                style: style_S4Lowclusteringzone_4,
                popuplayertitle: 'S4 – Low-clustering zone',
                interactive: true,
                title: '<img src="styles/legend/S4Lowclusteringzone_4.png" /> S4 – Low-clustering zone'
            });
var format_Roadnetwork_5 = new ol.format.GeoJSON();
var features_Roadnetwork_5 = format_Roadnetwork_5.readFeatures(json_Roadnetwork_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roadnetwork_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roadnetwork_5.addFeatures(features_Roadnetwork_5);
var lyr_Roadnetwork_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roadnetwork_5, 
                style: style_Roadnetwork_5,
                popuplayertitle: 'Road network',
                interactive: true,
                title: '<img src="styles/legend/Roadnetwork_5.png" /> Road network'
            });
var format_CriticalroadsurbanpairslostifcutS6_6 = new ol.format.GeoJSON();
var features_CriticalroadsurbanpairslostifcutS6_6 = format_CriticalroadsurbanpairslostifcutS6_6.readFeatures(json_CriticalroadsurbanpairslostifcutS6_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CriticalroadsurbanpairslostifcutS6_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CriticalroadsurbanpairslostifcutS6_6.addFeatures(features_CriticalroadsurbanpairslostifcutS6_6);
var lyr_CriticalroadsurbanpairslostifcutS6_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CriticalroadsurbanpairslostifcutS6_6, 
                style: style_CriticalroadsurbanpairslostifcutS6_6,
                popuplayertitle: 'Critical roads – urban pairs lost if cut (S6)',
                interactive: true,
    title: 'Critical roads – urban pairs lost if cut (S6)<br />\
    <img src="styles/legend/CriticalroadsurbanpairslostifcutS6_6_0.png" /> 272 - 542<br />\
    <img src="styles/legend/CriticalroadsurbanpairslostifcutS6_6_1.png" /> 542 - 810<br />\
    <img src="styles/legend/CriticalroadsurbanpairslostifcutS6_6_2.png" /> 810 - 1076<br />' });
var format_ShortcuthypothesesunverifiedS3_7 = new ol.format.GeoJSON();
var features_ShortcuthypothesesunverifiedS3_7 = format_ShortcuthypothesesunverifiedS3_7.readFeatures(json_ShortcuthypothesesunverifiedS3_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ShortcuthypothesesunverifiedS3_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ShortcuthypothesesunverifiedS3_7.addFeatures(features_ShortcuthypothesesunverifiedS3_7);
var lyr_ShortcuthypothesesunverifiedS3_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ShortcuthypothesesunverifiedS3_7, 
                style: style_ShortcuthypothesesunverifiedS3_7,
                popuplayertitle: 'Shortcut hypotheses (unverified, S3)',
                interactive: true,
                title: '<img src="styles/legend/ShortcuthypothesesunverifiedS3_7.png" /> Shortcut hypotheses (unverified, S3)'
            });
var format_S6Criticalbridge_8 = new ol.format.GeoJSON();
var features_S6Criticalbridge_8 = format_S6Criticalbridge_8.readFeatures(json_S6Criticalbridge_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_S6Criticalbridge_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_S6Criticalbridge_8.addFeatures(features_S6Criticalbridge_8);
var lyr_S6Criticalbridge_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_S6Criticalbridge_8, 
                style: style_S6Criticalbridge_8,
                popuplayertitle: 'S6 – Critical bridge',
                interactive: true,
                title: '<img src="styles/legend/S6Criticalbridge_8.png" /> S6 – Critical bridge'
            });
var format_KeyjunctionsS2S6_9 = new ol.format.GeoJSON();
var features_KeyjunctionsS2S6_9 = format_KeyjunctionsS2S6_9.readFeatures(json_KeyjunctionsS2S6_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KeyjunctionsS2S6_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KeyjunctionsS2S6_9.addFeatures(features_KeyjunctionsS2S6_9);
var lyr_KeyjunctionsS2S6_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KeyjunctionsS2S6_9, 
                style: style_KeyjunctionsS2S6_9,
                popuplayertitle: 'Key junctions (S2 / S6)',
                interactive: true,
    title: 'Key junctions (S2 / S6)<br />\
    <img src="styles/legend/KeyjunctionsS2S6_9_0.png" /> S6 failed junction<br />\
    <img src="styles/legend/KeyjunctionsS2S6_9_1.png" /> top betweenness<br />' });

lyr_DelegationsmedianroadtriptoBizertekm_0.setVisible(true);lyr_LACSspecialareanotadelegation_1.setVisible(true);lyr_Urbanzonesgaptonearestroadm_2.setVisible(true);lyr_S5Interdelegationconnector_3.setVisible(true);lyr_S4Lowclusteringzone_4.setVisible(true);lyr_Roadnetwork_5.setVisible(true);lyr_CriticalroadsurbanpairslostifcutS6_6.setVisible(true);lyr_ShortcuthypothesesunverifiedS3_7.setVisible(true);lyr_S6Criticalbridge_8.setVisible(true);lyr_KeyjunctionsS2S6_9.setVisible(true);
var layersList = [lyr_DelegationsmedianroadtriptoBizertekm_0,lyr_LACSspecialareanotadelegation_1,lyr_Urbanzonesgaptonearestroadm_2,lyr_S5Interdelegationconnector_3,lyr_S4Lowclusteringzone_4,lyr_Roadnetwork_5,lyr_CriticalroadsurbanpairslostifcutS6_6,lyr_ShortcuthypothesesunverifiedS3_7,lyr_S6Criticalbridge_8,lyr_KeyjunctionsS2S6_9];
lyr_DelegationsmedianroadtriptoBizertekm_0.set('fieldAliases', {'delegation': 'Delegation', 'zones': 'Urban zones', 'urban_ha': 'urban_ha', 'median_access_m': 'Median gap to road (m)', 'max_access_m': 'max_access_m', 'on_main_pct': 'on_main_pct', 'median_deg6km': 'median_deg6km', 'bridge_vuln_pct': 'Zones exposed to a single-bridge cut (%)', 'median_hub_road_km': 'Median road trip to Bizerte (km)', 'median_hub_line_km': 'median_hub_line_km', 'detour_ratio': 'Detour ratio', });
lyr_LACSspecialareanotadelegation_1.set('fieldAliases', {'area': 'area', 'note': 'note', });
lyr_Urbanzonesgaptonearestroadm_2.set('fieldAliases', {'zone_id': 'Zone ID', 'delegation': 'Delegation', 'area_ha': 'Area (ha)', 'road_access_m': 'Gap to nearest road (m)', 'on_main': 'on_main', 'community': 'community', 'deg6km': 'Zones within 6 km by road', 'triangles': 'triangles', 'clustering': 'clustering', 's4_flag': 's4_flag', 'same_nbrs': 'same_nbrs', 'cross_nbrs': 'cross_nbrs', 's5_connector': 's5_connector', 'bridge_vuln': 'Exposed to single-bridge cut (1 = yes)', 'hub_road_km': 'Road trip to Bizerte (km)', 'hub_line_km': 'hub_line_km', 'split': 'split', 'mlp_pred_km': 'mlp_pred_km', 'gcn_pred_km': 'gcn_pred_km', });
lyr_S5Interdelegationconnector_3.set('fieldAliases', {'zone_id': 'zone_id', 'delegation': 'delegation', 'area_ha': 'area_ha', 'road_access_m': 'road_access_m', 'on_main': 'on_main', 'community': 'community', 'deg6km': 'deg6Km', 'triangles': 'triangles', 'clustering': 'clustering', 's4_flag': 's4_flag', 'same_nbrs': 'Same-delegation neighbours', 'cross_nbrs': 'Cross-delegation neighbours', 's5_connector': 's5_connector', 'bridge_vuln': 'bridge_vuln', 'hub_road_km': 'hub_road_km', 'hub_line_km': 'hub_line_km', 'split': 'split', 'mlp_pred_km': 'mlp_pred_km', 'gcn_pred_km': 'gcn_pred_km', });
lyr_S4Lowclusteringzone_4.set('fieldAliases', {'zone_id': 'zone_id', 'delegation': 'delegation', 'area_ha': 'area_ha', 'road_access_m': 'road_access_m', 'on_main': 'on_main', 'community': 'community', 'deg6km': 'deg6Km', 'triangles': 'triangles', 'clustering': 'clusterin', 's4_flag': 's4_flag', 'same_nbrs': 'same_nbrs', 'cross_nbrs': 'cross_nbrs', 's5_connector': 's5_connector', 'bridge_vuln': 'bridge_vuln', 'hub_road_km': 'hub_road_km', 'hub_line_km': 'hub_line_km', 'split': 'split', 'mlp_pred_km': 'mlp_pred_km', 'gcn_pred_km': 'gcn_pred_km', });
lyr_Roadnetwork_5.set('fieldAliases', {'length_m': 'length_m', 'rte_typ': 'rte_typ', 'main_net': 'main_net', 'btw': 'btw', 'bridge': 'bridge', 'lost_pairs': 'lost_pairs', 's6_role': 's6_role', });
lyr_CriticalroadsurbanpairslostifcutS6_6.set('fieldAliases', {'length_m': 'Length (m)', 'rte_typ': 'Road type code', 'main_net': 'main_net', 'btw': 'btw', 'bridge': 'bridge', 'lost_pairs': 'Urban zone pairs lost if cut', 's6_role': 's6_role', });
lyr_ShortcuthypothesesunverifiedS3_7.set('fieldAliases', {'rank': 'Rank', 'zone_a': 'Zone A', 'deleg_a': 'Delegation A', 'zone_b': 'Zone B', 'deleg_b': 'Delegation B', 'line_km': 'Straight line (km)', 'road_km': 'By road (km)', 'detour_ratio': 'Detour ratio', 'extra_km': 'extra_km', 'status': 'Status', });
lyr_S6Criticalbridge_8.set('fieldAliases', {'length_m': 'Length (m)', 'rte_typ': 'Road type code', 'main_net': 'main_net', 'btw': 'btw', 'bridge': 'bridge', 'lost_pairs': 'Urban zone pairs lost if cut', 's6_role': 'Role', });
lyr_KeyjunctionsS2S6_9.set('fieldAliases', {'rank': 'Rank', 'btw': 'Betweenness', 'degree': 'Degree', 'articulation': 'Articulation point (1 = yes)', 'delegation': 'Delegation', 'role': 'Role', });
lyr_DelegationsmedianroadtriptoBizertekm_0.set('fieldImages', {'delegation': 'TextEdit', 'zones': 'Range', 'urban_ha': 'Hidden', 'median_access_m': 'TextEdit', 'max_access_m': 'Hidden', 'on_main_pct': 'Hidden', 'median_deg6km': 'Hidden', 'bridge_vuln_pct': 'TextEdit', 'median_hub_road_km': 'TextEdit', 'median_hub_line_km': 'Hidden', 'detour_ratio': 'TextEdit', });
lyr_LACSspecialareanotadelegation_1.set('fieldImages', {'area': 'TextEdit', 'note': 'TextEdit', });
lyr_Urbanzonesgaptonearestroadm_2.set('fieldImages', {'zone_id': 'Range', 'delegation': 'TextEdit', 'area_ha': 'TextEdit', 'road_access_m': 'TextEdit', 'on_main': 'Hidden', 'community': 'Hidden', 'deg6km': 'Range', 'triangles': 'Hidden', 'clustering': 'Hidden', 's4_flag': 'Hidden', 'same_nbrs': 'Hidden', 'cross_nbrs': 'Hidden', 's5_connector': 'Hidden', 'bridge_vuln': 'Range', 'hub_road_km': 'TextEdit', 'hub_line_km': 'Hidden', 'split': 'Hidden', 'mlp_pred_km': 'Hidden', 'gcn_pred_km': 'Hidden', });
lyr_S5Interdelegationconnector_3.set('fieldImages', {'zone_id': 'Range', 'delegation': 'TextEdit', 'area_ha': 'Hidden', 'road_access_m': 'Hidden', 'on_main': 'Hidden', 'community': 'Hidden', 'deg6km': 'Range', 'triangles': 'Hidden', 'clustering': 'Hidden', 's4_flag': 'Hidden', 'same_nbrs': 'Range', 'cross_nbrs': 'Range', 's5_connector': 'Hidden', 'bridge_vuln': 'Hidden', 'hub_road_km': 'Hidden', 'hub_line_km': 'Hidden', 'split': 'Hidden', 'mlp_pred_km': 'Hidden', 'gcn_pred_km': 'Hidden', });
lyr_S4Lowclusteringzone_4.set('fieldImages', {'zone_id': 'Range', 'delegation': 'TextEdit', 'area_ha': 'Hidden', 'road_access_m': 'Hidden', 'on_main': 'Hidden', 'community': 'Hidden', 'deg6km': 'Range', 'triangles': 'Hidden', 'clustering': 'TextEdit', 's4_flag': 'Hidden', 'same_nbrs': 'Hidden', 'cross_nbrs': 'Hidden', 's5_connector': 'Hidden', 'bridge_vuln': 'Hidden', 'hub_road_km': 'Hidden', 'hub_line_km': 'Hidden', 'split': 'Hidden', 'mlp_pred_km': 'Hidden', 'gcn_pred_km': 'Hidden', });
lyr_Roadnetwork_5.set('fieldImages', {'length_m': 'TextEdit', 'rte_typ': 'Range', 'main_net': 'Hidden', 'btw': 'Hidden', 'bridge': 'Hidden', 'lost_pairs': 'Hidden', 's6_role': 'Hidden', });
lyr_CriticalroadsurbanpairslostifcutS6_6.set('fieldImages', {'length_m': 'TextEdit', 'rte_typ': 'Range', 'main_net': 'Hidden', 'btw': 'Hidden', 'bridge': 'Hidden', 'lost_pairs': 'Range', 's6_role': 'Hidden', });
lyr_ShortcuthypothesesunverifiedS3_7.set('fieldImages', {'rank': 'Range', 'zone_a': 'Range', 'deleg_a': 'TextEdit', 'zone_b': 'Range', 'deleg_b': 'TextEdit', 'line_km': 'TextEdit', 'road_km': 'TextEdit', 'detour_ratio': 'TextEdit', 'extra_km': 'Hidden', 'status': 'TextEdit', });
lyr_S6Criticalbridge_8.set('fieldImages', {'length_m': 'TextEdit', 'rte_typ': 'Range', 'main_net': 'Hidden', 'btw': 'Hidden', 'bridge': 'Hidden', 'lost_pairs': 'Range', 's6_role': 'TextEdit', });
lyr_KeyjunctionsS2S6_9.set('fieldImages', {'rank': 'Range', 'btw': 'TextEdit', 'degree': 'Range', 'articulation': 'Range', 'delegation': 'TextEdit', 'role': 'TextEdit', });
lyr_DelegationsmedianroadtriptoBizertekm_0.set('fieldLabels', {'delegation': 'inline label - always visible', 'zones': 'inline label - always visible', 'median_access_m': 'inline label - always visible', 'bridge_vuln_pct': 'inline label - always visible', 'median_hub_road_km': 'inline label - always visible', 'detour_ratio': 'inline label - always visible', });
lyr_LACSspecialareanotadelegation_1.set('fieldLabels', {'area': 'inline label - always visible', 'note': 'inline label - always visible', });
lyr_Urbanzonesgaptonearestroadm_2.set('fieldLabels', {'zone_id': 'inline label - always visible', 'delegation': 'inline label - always visible', 'area_ha': 'inline label - always visible', 'road_access_m': 'inline label - always visible', 'deg6km': 'inline label - always visible', 'bridge_vuln': 'inline label - always visible', 'hub_road_km': 'inline label - always visible', });
lyr_S5Interdelegationconnector_3.set('fieldLabels', {'zone_id': 'inline label - always visible', 'delegation': 'inline label - always visible', 'deg6km': 'inline label - always visible', 'same_nbrs': 'inline label - always visible', 'cross_nbrs': 'inline label - always visible', });
lyr_S4Lowclusteringzone_4.set('fieldLabels', {'zone_id': 'inline label - always visible', 'delegation': 'inline label - always visible', 'deg6km': 'inline label - always visible', 'clustering': 'inline label - always visible', });
lyr_Roadnetwork_5.set('fieldLabels', {'length_m': 'inline label - always visible', 'rte_typ': 'inline label - always visible', });
lyr_CriticalroadsurbanpairslostifcutS6_6.set('fieldLabels', {'length_m': 'inline label - always visible', 'rte_typ': 'inline label - always visible', 'lost_pairs': 'inline label - always visible', });
lyr_ShortcuthypothesesunverifiedS3_7.set('fieldLabels', {'rank': 'inline label - always visible', 'zone_a': 'inline label - always visible', 'deleg_a': 'inline label - always visible', 'zone_b': 'inline label - always visible', 'deleg_b': 'inline label - always visible', 'line_km': 'inline label - always visible', 'road_km': 'inline label - always visible', 'detour_ratio': 'inline label - always visible', 'status': 'inline label - always visible', });
lyr_S6Criticalbridge_8.set('fieldLabels', {'length_m': 'inline label - always visible', 'rte_typ': 'inline label - always visible', 'lost_pairs': 'inline label - always visible', 's6_role': 'inline label - always visible', });
lyr_KeyjunctionsS2S6_9.set('fieldLabels', {'rank': 'inline label - always visible', 'btw': 'inline label - always visible', 'degree': 'inline label - always visible', 'articulation': 'inline label - always visible', 'delegation': 'inline label - always visible', 'role': 'inline label - always visible', });
lyr_KeyjunctionsS2S6_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});