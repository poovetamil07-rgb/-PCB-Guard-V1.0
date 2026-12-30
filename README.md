# PCB Guard V1.0
### 12V DC Power Protection and Monitoring System

PCB Guard V1.0 is a virtual design and simulation project focused on
12V DC power protection, monitoring, and fault detection.

## Project Overview
The system is designed to demonstrate:
- Input reverse-polarity and overvoltage protection.
- 12V to 3.3V buck converter design.
- Load switching using a MOSFET.
- Current and voltage sensing using an INA219-based model.
- Temperature monitoring concept using a TMP102.
- A Flask-based monitoring dashboard.

## Tools and Technologies
- **KiCad:** Schematic and PCB design.
- **LTspice:** Circuit simulation.
- **Python & Flask:** Dashboard development.
- **HTML, CSS & JavaScript:** Dashboard interface.

## Simulation Modules
1. Input Protection
2. Buck Converter
3. MOSFET Load Switching
4. INA219 Shunt-Sensing Model
5. Temperature-Dependent Equivalent Model

## Dashboard
The Flask dashboard displays simulated voltage, current,
power, temperature, load status, and fault alerts.

**Note:** This is a virtual project. Dashboard readings are
simulated and are not collected from physical hardware.

## Project Structure
- `KiCad_Schematic/` - KiCad schematic files
- `LTspice/` - LTspice simulation files
- `Dashboard/` - Flask dashboard application
- ## Dashboard Preview

![PCB Guard Dashboard](Dashboard/PCB_Guard_Dashboard.png)

## Project Status
Virtual design and simulation completed.
No physical PCB fabrication or hardware validation performed.

## Author
T. Pooventhan
B.E. Electrical and Electronics Engineering
SRM Easwari Engineering College
