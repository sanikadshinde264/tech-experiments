import java.net.ServerSocket;
import java.net.*;
import java.io.*;
public class TwoWayServer {
    public static void main(String[] args)throws IOException {
        ServerSocket ss = new ServerSocket(5999);
        Socket s = ss.accept();

        InputStreamReader ips = new InputStreamReader(s.getInputStream());
        BufferedReader bf = new BufferedReader(ips);
        String strs = bf.readLine();
        System.out.println("Client Says : "+strs);

        PrintWriter pr = new PrintWriter(s.getOutputStream());
        pr.println("Yes,All Working Properly.");
        pr.flush();
    }
}
