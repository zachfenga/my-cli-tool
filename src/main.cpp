#include <iostream>
#include <string>

int main(int argc, char* argv[]) {
    if (argc >= 2 && std::string(argv[1]) == "--help") {
        std::cout << "my-cli-tool: a C++ command-line tool.\n";
        std::cout << "Usage: my-cli-tool [options]\n";
        return 0;
    }

    std::cout << "Hello from my-cli-tool!\n";
    return 0;
}
