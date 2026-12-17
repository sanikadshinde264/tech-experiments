import java.sql.*;
public class JdbcSelectDemo
{
    public static void main(String[] args)
    {
        try
        {
            Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");
            Connection conn=DriverManager.getConnection("jdbc:odbc:DSN1");
            Statement st=conn.createStatement();
            String s="select * from stud";
            //String s1="select * from stud where id=2";
            ResultSet rs=st.executeQuery(s);

            while(rs.next())
            {
                System.out.println("\n"+rs.getInt(1)+"\t"+rs.getString(2)+"\t"+rs.getString(3));
            }
            st.close();
            conn.close();
        }

        catch(Exception e)
        {
            System.out.println(e.getMessage());
        }
        finally
        {
            System.out.println("Program is Executed");
        }
    }
}
