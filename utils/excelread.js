import XLSX from 'xlsx'
export function getdata(row,col){
    const workbook=XLSX.readFile('testdata/testdata.xlsx')
    const sheet=workbook.Sheets['logindata']
    const celladdress=XLSX.utils.encode_cell({//converting to json
        r:row-1,
        c:col-1
    })
    const cell=sheet[celladdress]
    return cell?cell.v:undefined
}
