import {Document, Page, View, Text, Image, StyleSheet, pdf, Font} from '@react-pdf/renderer';
import BNazanin from '../../assets/fonts/bNazanin/BNazanin.woff';
import darmanLogo from '../../assets/img/pdf/DarmanLogo.png';
import gad from '../../assets/img/pdf/Allah.png';
import backImg from '../../assets/img/pdf/bkg.png';
import Str from "../../dev/localization";
import Api from "../../dev/service/Api";
import ApiUrls from "../../dev/service/ApiUrls";

Font.register({
    family: 'B Nazanin',
    src: BNazanin,
    format: 'truetype',
});

    const styles = StyleSheet.create({
        page: {
            paddingRight: 10,
            paddingLeft: 10,
            paddingTop:5,
            direction: 'rtl',
            position: "relative",
            paddingBottom: 40
        },
        darman: {
            width: '65px',
            height: '60px',
            marginBottom: 3,
            marginRight: 20
        },
        gad: {
            width: '100px',
            height: '80px',
            marginBottom: 3,
        },
        text: {
            marginBottom: 7,
            fontSize: 14,
            textAlign: 'center',
            fontFamily: 'B Nazanin',
        },
        table: {
            display: 'table',
            width: '100%',
            marginTop: 10,
            border: '1px solid #02224d',
            direction: 'rtl'
        },
        tableRow: {
            flexDirection: 'row-reverse',
            direction: 'rtl',
            borderBottom: '1px solid #02224d',
            padding: 2
        },
        tableCell: {
            padding: 2,
            width: '20%',
            textAlign: 'center',
            fontFamily: 'B Nazanin',
            fontSize: 11
        },
        tableCell2: {
            width: '70%',
        },
        tableHeaderRow: {
            backgroundColor: '#02224d',
        },
        headerCell: {
            fontWeight: 'bold',
            fontFamily: 'B Nazanin',
            fontSize: "10px",
            color: "#fff"
        },
        level1: {
            backgroundColor: '#4eacff',
        },
        level2: {
            backgroundColor: '#abd3f6',
        },
        line: {
            width: '100%',
            height: 2,
            backgroundColor: 'black',
            marginBottom: 5,
        },
        footer: {
            position: 'absolute',
            bottom: 10,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: 10,
            fontFamily: 'B Nazanin',
        },
        headerPage: {
            alignItems: 'baseline',
            display: 'flex',
            justifyContent: 'space-between',
            flexDirection: 'row',
        },
        headerText :{
            marginBottom: '0px',
        },
        backgroundImage: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: 0.1,
            zIndex: -1,
        },
        viewPage: {
            zIndex: 1,
            marginBottom: 5
        }
    });



    const MyDocument = ({data}) => {
        return(<Document>
            <Page style={styles.page}>
                <Image src={backImg} fixed style={styles.backgroundImage} />
                <View style={styles.viewPage}>
                    <View style={styles.headerPage}>
                        <Image src={darmanLogo} style={styles.darman}/>
                        <Text style={[styles.text, styles.headerText]}>{data.introductions[0].etebarDorehTitle}</Text>
                        <Image src={gad} style={styles.gad}/>
                    </View>
                    <View style={styles.line} />
                    <Text style={styles.text}>{data.introductions[0].orgTypeTitle} : {data.introductions[0].organizationName}</Text>
                    <Text style={styles.text}>{data.introductions[0].universityTitle}</Text>
                    <Text style={styles.text}>{Str.organizationRank} : {data.introductions[0].rank}</Text>
                    {data.parameters.map(item => {
                        return(<Text style={styles.text}>{item.parameterText} : {item.parameterValue}</Text>)
                    })}
                    <View style={styles.table}>
                        <View style={[styles.tableRow, styles.tableHeaderRow]}>
                            <Text style={[styles.tableCell, styles.headerCell, styles.tableCell2]}>{Str.description}</Text>
                            <Text style={[styles.tableCell, styles.headerCell]}>{Str.totalPercent}</Text>
                            <Text style={[styles.tableCell, styles.headerCell]}>{Str.level1Percent}</Text>
                            <Text style={[styles.tableCell, styles.headerCell]}>{Str.level2Percent}</Text>
                            <Text style={[styles.tableCell, styles.headerCell]}>{Str.level3Percent}</Text>
                        </View>
                        {data.mehvars.map((row, index) => (
                            <View key={index} style={[
                                styles.tableRow,
                                row.mehvarSortOrder === 0 && row.zirMehvarSortOrder === 0 ? styles.level1 : (row.mehvarSortOrder !== 0 && row.zirMehvarSortOrder === 0 && styles.level2 ),
                            ]}>
                                <Text style={[styles.tableCell, styles.tableCell2]}>{row.title}</Text>
                                <Text style={styles.tableCell}>{row.totalPercent}</Text>
                                <Text style={styles.tableCell}>{row.l1Percent}</Text>
                                <Text style={styles.tableCell}>{row.l2Percent}</Text>
                                <Text style={styles.tableCell}>{row.l3Percent}</Text>
                            </View>
                        ))}
                    </View>
                </View>
                <Text
                    style={styles.footer}
                    render={({ pageNumber, totalPages }) => `صفحه ${pageNumber} از ${totalPages}`}
                    fixed
                />
            </Page>
        </Document>)
    }
    const ReportCardPdf = ({accInstanceId}) => {
        const handleDownload = async () => {
            const result = await Api.get(ApiUrls.getKarnameh(ApiUrls.query({AccreditationInstanceId: accInstanceId})))
            if (result.success) {
                const blob = await pdf(<MyDocument data={result.data}/>).toBlob();
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = 'MyDocument.pdf';
                link.click();
                URL.revokeObjectURL(url);
            }

        };

        return (
            <>
                <button onClick={handleDownload}>Download PDF</button>
            </>
        );
    }

export default ReportCardPdf