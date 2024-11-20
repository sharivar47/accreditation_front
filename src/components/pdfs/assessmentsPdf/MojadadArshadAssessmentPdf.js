import React, {useState} from 'react';
import { Document, Font, Image, Page, pdf, StyleSheet, Text, View } from "@react-pdf/renderer";
import Api from "../../../dev/service/Api";
import ApiUrls from "../../../dev/service/ApiUrls";
import BNazanin from "../../../assets/fonts/vazir/ttf/Vazirmatn-ExtraLight.ttf";
import darmanLogo from "../../../assets/img/pdf/DarmanLogo.png";
import gad from "../../../assets/img/pdf/Allah.png";
import Str from "../../../dev/localization";
import DateHelper from "../../../dev/helpers/DateHelper";
import BaseHelper from "../../../dev/helpers/BaseHelper";

Font.register({
    family: 'Vazirmatn',
    src: BNazanin,
    format: 'truetype',
});

const styles = StyleSheet.create({
    page: {
        paddingRight: 10,
        paddingLeft: 10,
        paddingTop: 5,
        paddingBottom: 40, // Space for footer
        direction: 'rtl',
        position: "relative",
    },
    headerPage: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 7,
    },
    darman: {
        width: 60,
        height: 55,
        marginRight: 20,
    },
    gad: {
        width: 95,
        height: 75,
    },
    text: {
        fontSize: 11,
        fontFamily: 'Vazirmatn',
        marginBottom: 3,
        fontWeight: 700,
        textAlign: 'right'
    },
    table: {
        display: 'table',
        width: '100%',
        border: '1px solid #d3d3d3',
    },
    tableRow: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        borderBottom: '1px solid #d3d3d3',
        width: '100%',
    },
    tableHeaderRow: {
        flexDirection: 'row-reverse',
        backgroundColor: '#f0f0f0',
        borderBottom: '1px solid #d3d3d3',
    },
    tableCellA: {
        width: '30%', // Consistent width for first column
        padding: 4,
        textAlign: 'right',
        fontFamily: 'Vazirmatn',
        fontSize: 10,
    },
    tableCellBWrapper: {
        width: '70%',
        display: 'flex',
        flexDirection: 'column',
    },
    headerCellStandard: {
        width: '30%',
        color: "#000",
        fontWeight: 'bold',
        fontFamily: 'Vazirmatn',
        fontSize: 9,
        textAlign: 'center',
        padding: 4,
    },
    headerCellLarge: {
        width: '60%', // Consistent width for large column
        color: "#000",
        fontWeight: 'bold',
        fontFamily: 'Vazirmatn',
        fontSize: 10,
        textAlign: 'center',
        padding: 4,
    },
    headerCellSmall: {
        width: '10%', // Consistent width for small columns
        color: "#000",
        fontWeight: 'bold',
        fontFamily: 'Vazirmatn',
        fontSize: 10,
        textAlign: 'center',
        padding: 4,
    },
    nestedTableRow: {
        flexDirection: 'row-reverse',
        borderBottom: '1px solid #d3d3d3',
        width: '100%',
    },
    nestedTableCellLarge: {
        width: '60%', // Matches header width for large cells
        padding: 4,
        fontSize: 9,
        fontFamily: 'Vazirmatn',
        textAlign: 'right',
        borderRight: '1px solid #d3d3d3',
    },
    nestedTableCellSmall: {
        width: '10%', // Matches header width for small cells
        padding: 4,
        fontSize: 9,
        fontFamily: 'Vazirmatn',
        textAlign: 'center',
        borderRight: '1px solid #d3d3d3',
    },
    footer: {
        position: 'absolute',
        bottom: 10,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontSize: 8,
        fontFamily: 'Vazirmatn',
    },
    headerTextWrapper: {
        textAlign: "center",
        alignItems: "center",
        justifyContent: "center"
    },
    headerWrapper: {
        display: "flex",
        flexDirection: "row-reverse",
        width: "70%"
    },
    noBorderBottom: {
        borderBottom: 'none',
    },
});

const formatText = (text) => text ? text.replace(/\t/g, ' ') : text

const MyDocument = ({ data }) => (
    <Document>
        <Page style={styles.page} orientation="landscape">
            <View style={styles.headerPage} fixed>
                <Image src={darmanLogo} style={styles.darman} />
                <View style={styles.headerTextWrapper}>
                    <Text style={styles.text}>{data.etebardoreh}</Text>
                    <Text style={styles.text}>{data.university}</Text>
                    <Text style={styles.text}>{data.arzyabCredentials}</Text>
                </View>
                <Image src={gad} style={styles.gad} />
            </View>
            <View style={styles.table} fixed>
                <View style={styles.tableHeaderRow}>
                    <Text style={styles.headerCellStandard}>{Str.standardAxis}</Text>
                    <View style={styles.headerWrapper}><Text style={styles.headerCellLarge}>{Str.metric}</Text>
                        <Text style={styles.headerCellSmall}>{Str.organizationOpinion}</Text>
                        <Text style={styles.headerCellSmall}>{Str.universityOpinion}</Text>
                        <Text style={styles.headerCellSmall}>{Str.firstEvaluatorOpinion}</Text>
                        <Text style={styles.headerCellSmall}>{Str.secondEvaluatorOpinion}</Text>
                        <Text style={styles.headerCellSmall}>{Str.secondSeniorAnswer}</Text></View>
                </View>
            </View>
            <View style={styles.table}>
                {data.groupedData.map((row, index) => (
                    <View key={index} style={styles.tableRow} wrap={false}>
                        <Text style={styles.tableCellA} fixed>{formatText(row.title)}</Text>
                        <View style={styles.tableCellBWrapper}>
                            {row.sanjehMojadadArshadDetails.map((item, subIndex) => (
                                <View
                                    key={subIndex}
                                    style={[
                                        styles.nestedTableRow,
                                        subIndex === row.sanjehMojadadArshadDetails.length - 1 ? styles.noBorderBottom : null
                                    ]}
                                    wrap={false}
                                >
                                    <Text style={styles.nestedTableCellLarge}>{formatText(item.sanjehTitle)}</Text>
                                    <Text style={styles.nestedTableCellSmall}>{formatText(item.orgResponse)}</Text>
                                    <Text style={styles.nestedTableCellSmall}>{formatText(item.universityOpinion)}</Text>
                                    <Text style={styles.nestedTableCellSmall}>{formatText(item.firstArzyabResponse)}</Text>
                                    <Text style={styles.nestedTableCellSmall}>{formatText(item.secondArzyabResponse)}</Text>
                                    <Text style={styles.nestedTableCellSmall}>{formatText(item.secondArzyabArshadResponse)}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                ))}
            </View>
            <Text style={styles.footer} render={({ pageNumber, totalPages }) => `صفحه ${pageNumber} از ${totalPages}`} fixed />
        </Page>
    </Document>
);

const MojadadArshadAssessmentPdf = ({ accInstanceId, row }) => {
    const handleDownload = async () => {
        BaseHelper.showLoading()
        try {
            const result = await Api.get(ApiUrls.getPdfDataEvaluationMojadadArshad(ApiUrls.query({ accInstanceGuid: accInstanceId, fieldGuid: row.fieldGUID, arzyabUserGUID: row.arzyabUserGUID, arzyabArshadUserGUID: row.arzyabArshadUserGUID })), {silent: true});
            if (result.success) {
                const blob = await pdf(<MyDocument data={result.data} />).toBlob();
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                const date = DateHelper.getCurrentJalaliDate();
                link.download = `${result.data.fieldTitle}_${date}`;
                link.click();
                URL.revokeObjectURL(url);
            }
        } finally {
            BaseHelper.hideLoading()
        }
    };

    return <i className="fa fa-file-pdf text-primary font-icon cursor-pointer" onClick={handleDownload} />;
};

export default MojadadArshadAssessmentPdf;
