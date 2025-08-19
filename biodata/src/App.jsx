import React, { useState,useId } from "react";
import "./index.css"
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  pdf,
  LinearGradient,
} from "@react-pdf/renderer";

// PDF Styles
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 12,
    fontFamily: "Helvetica",
    backgroundColor: "#fdf6f9",
  },
  header: {
    textAlign: "center",
    marginBottom: 6,
    color:"blue",
    paddingBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: "#e60073",
    marginBottom: 8,
  },
   flower: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 10,
  },
  creater:{
     textAlign:"center",
     fontSize:6,
     opacity:5,
     color:"blue"
  },
  section: {
    marginBottom: 15,
    padding: 12,
    backgroundColor: "#fff0f5",
    border: "2px solid #ffb6c1",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
   
  },
  row: { flexDirection: "row", marginBottom: 10 },
  label: { width: "40%", fontWeight: "bold" ,fontSize:18,color: "#ff1493" },
  value: { width: "60%",  fontSize:16 ,color:"#333"},

});

//for border emoji
const Border = ({ children }) => (
  <View>
    {/* Top Border */}
    <Text style={{ textAlign: "center",marginBottom:10 }}>
      {Array(100).fill("🌸").join(" ")}
    </Text>

    {/* Content with side borders */}
    <View style={{ flexDirection: "row" }}>
      
      <View style={{ flex: 1 }}>{children}</View>
      
    </View>

    {/* Bottom Border */}
    <Text style={{ textAlign: "center" }}>
      {Array(100).fill("🌸").join(" ")}
    </Text>
  </View>
);

// PDF Component
const MyBiodata = ({ formData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}> Biodata </Text>
      </View>
      <Border>

      <View style={styles.section}>
        <View style={styles.row}><Text style={styles.label}>1.Full Name:</Text><Text style={styles.value}>{formData.name}</Text></View>
        <View style={styles.row}><Text style={styles.label}>2.Age:</Text><Text style={styles.value}>{formData.age}</Text></View>
        <View style={styles.row}><Text style={styles.label}>3.Gender:</Text><Text style={styles.value}>{formData.gender}</Text></View>
        <View style={styles.row}><Text style={styles.label}>4.Marital Status:</Text><Text style={styles.value}>{formData.married}</Text></View>
        <View style={styles.row}><Text style={styles.label}>5.Skin Color:</Text><Text style={styles.value}>{formData.color}</Text></View>
        <View style={styles.row}><Text style={styles.label}>6.Height:</Text><Text style={styles.value}>{formData.height} cm</Text></View>
        <View style={styles.row}><Text style={styles.label}>7.Weight:</Text><Text style={styles.value}>{formData.weight} kg</Text></View>
        <View style={styles.row}><Text style={styles.label}>8.Father's Name:</Text><Text style={styles.value}>{formData.father}</Text></View>
        <View style={styles.row}><Text style={styles.label}>9.Family Members:</Text><Text style={styles.value}>{formData.family}</Text></View>
        <View style={styles.row}><Text style={styles.label}>10.Education:</Text><Text style={styles.value}>{formData.education}</Text></View>
        <View style={styles.row}><Text style={styles.label}>11.Occupation:</Text><Text style={styles.value}>{formData.occupation}</Text></View>
        <View style={styles.row}><Text style={styles.label}>12.Email:</Text><Text style={styles.value}>{formData.email}</Text></View>
        <View style={styles.row}><Text style={styles.label}>13.Phone:</Text><Text style={styles.value}>{formData.phone}</Text></View>
        <View style={styles.row}><Text style={styles.label}>14.Address:</Text><Text style={styles.value}>{formData.address}</Text></View>
        <View style={styles.row}><Text style={styles.label}>15.Skills:</Text><Text style={styles.value}>{formData.skills}</Text></View>
      </View>
      </Border>
      <View style={styles.creater}><Text >Created by Tasauvar Ansari</Text></View>
    </Page>
  </Document>
);

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    married: "",
    father:'',
    family: "",
    education:'',
    occupation: "",
    color: "",
    height: "",
    weight: "",
    email: "",
    phone: "",
    address: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Direct PDF Download Function
  const downloadPDF = async () => {
    const blob = await pdf(<MyBiodata formData={formData} />).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Biodata.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };
  

  //check form is valid or not
  const isFormValid = Object.values(formData).every((val) => val.trim() !== "");

  
  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Generate Biodata</h1>

      
      <input type="text" name="name" placeholder="Full Name" onChange={handleChange} className="w-full p-2 mb-2 border rounded" required/>
      <input type="number" name="age" placeholder="Age" onChange={handleChange} className="w-full p-2 mb-2 border rounded" required/>
      {/* <input type="text" name="gender" placeholder="Gender" onChange={handleChange} className="w-full p-2 mb-2 border rounded" required/>
       */}
       <label className="font-semibold pr-10 rounded-md border w-full flex flex-row justify-between items-center px-2 ">
        Select The Gender   :
      <select name="gender" onChange={handleChange}className=" mr-16 p-2 cursor-pointer  rounded truncate" required >
        <option value=""> Select</option>
        <option value="Male"> Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>

</select>
</label>

<br />
<label className="font-semibold pr-10 rounded-md border w-full flex flex-row justify-between items-center px-2 mb-2">
<label >Select Marital Status :   </label> 
<select name="married" onChange={handleChange} className=" mr-16 p-2 cursor-pointer  rounded truncate" required >
  <option value=""> Select</option>
  <option value="Single"> Single</option>
  <option value="Married">Married</option>

</select>
</label>


      <input type="text" name="father" placeholder="Father's Name" onChange={handleChange} className="w-full p-2 mb-2 border rounded"  required/>
      <input type="text" name="family" placeholder="Family Members" onChange={handleChange} className="w-full p-2 mb-2 border rounded"  required/>
      <input type="text" name="education" placeholder="Education" onChange={handleChange} className="w-full p-2 mb-2 border rounded"  required/>
      <input type="text" name="occupation" placeholder="Occupation" onChange={handleChange} className="w-full p-2 mb-2 border rounded"  required/>
      <input type="text" name="color" placeholder="Skin Color" onChange={handleChange} className="w-full p-2 mb-2 border rounded"  required/>
      <input type="number" name="height" placeholder="Height (cm)" onChange={handleChange} className="w-full p-2 mb-2 border rounded"  required/>
      <input type="number" name="weight" placeholder="Weight (kg)" onChange={handleChange} className="w-full p-2 mb-2 border rounded"  required/>
      <input type="email" name="email" placeholder="Email" onChange={handleChange} className="w-full p-2 mb-2 border rounded"  required/>
      <input type="number" name="phone" placeholder="Phone Number" onChange={handleChange} className="w-full p-2 mb-2 border rounded "required  pattern="[0-9]{10}" 
  maxLength="10"/>
      <input type="text" name="address" placeholder="Address" onChange={handleChange} className="w-full p-2 mb-2 border rounded" required/>
      <input type="text" name="skills" placeholder="Skills" onChange={handleChange} className="w-full p-2 mb-2 border rounded" required/>

      {/*  Direct Download Button */}
      <button
        onClick={downloadPDF}
        disabled={!isFormValid}
        className={`w-full p-2 rounded mt-4 ${
          isFormValid ? "bg-blue-600 text-white" : "bg-gray-400 text-gray-700 cursor-not-allowed"
        }`}
      >
        Download Biodata PDF
      </button>
    </div>
  );
}
