#include <iostream>
#include <fstream>

int main(int argc, char* argv[]) {
    if (argc < 4) {
        std::cerr << "Usage: booking.exe <name> <place> <persons>\n";
        return 1;
    }
    std::string name = argv[1];
    std::string place = argv[2];
    std::string persons = argv[3];
    
    std::ofstream out("bookings.txt", std::ios::app);
    if (!out) {
        std::cerr << "Failed to open bookings.txt for writing\n";
        return 1;
    }
    out << name << "," << place << "," << persons << "\n";
    return 0;
}
