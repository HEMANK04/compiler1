import java.util.concurrent.*;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Video demo: 12:30 pe 10 bachon ne ek saath "Run" dabaya. Kya hoga?
 *
 * Chalane ka tareeka (Java 11+ chahiye, compile ki zaroorat nahi):
 *
 *   java CompilerDemo.java 1        -> ek-ek karke (line me), aakhri bacha 20s
 *   java CompilerDemo.java 2        -> 2 slots (aapke real code jaisa), aakhri bacha 10s
 *   java CompilerDemo.java 4        -> 4 slots, aakhri bacha 6s
 *   java CompilerDemo.java 10       -> sab ek saath -> 2GB server pe RAM khatam, CRASH
 *   java CompilerDemo.java 10 8     -> 8GB ka server (vertical scaling), sabko 2s
 *
 * Pehla argument  = slots (ek saath kitne code chal sakte hain)
 * Doosra argument = server ki RAM GB me (default 2)
 *
 * Note: ye simulation hai. Asli code nahi chalta, Thread.sleep se 2 second ka "run" banaya hai.
 */
public class CompilerDemo {

    // Ek Java code run hone me kitna time lagta hai (compile + JVM start + run)
    static final int RUN_TIME_MS = 2000;

    // Ek Java program kitni RAM khata hai (JVM ~200-500MB)
    static final int RAM_PER_RUN_MB = 512;

    static final String[] STUDENTS = {
        "Rahul", "Priya", "Aman", "Sneha", "Rohit",
        "Neha", "Arjun", "Pooja", "Karan", "Simran"
    };

    static long startTime;
    static int serverRamMb;
    static final AtomicInteger ramUsedMb = new AtomicInteger(0);
    static final double[] answerTime = new double[STUDENTS.length];

    public static void main(String[] args) throws Exception {
        int slots = args.length > 0 ? Integer.parseInt(args[0]) : 1;
        int ramGb = args.length > 1 ? Integer.parseInt(args[1]) : 2;
        serverRamMb = ramGb * 1024;

        System.out.println("==============================================================");
        System.out.println(" Server RAM      : " + ramGb + " GB (" + serverRamMb + " MB)");
        System.out.println(" Ek Java run     : " + RAM_PER_RUN_MB + " MB RAM, " + RUN_TIME_MS / 1000 + " second");
        System.out.println(" Slots           : " + slots + "  (ek saath itne code chalenge, baaki QUEUE me)");
        System.out.println(" Safe max slots  : " + (serverRamMb / RAM_PER_RUN_MB) + "  (RAM / ek run ki RAM)");
        System.out.println("==============================================================\n");

        // ---- YAHI HAI QUEUE ----
        // Jo request turant nahi chal sakti, wo is line me wait karti hai.
        BlockingQueue<Runnable> queue = new LinkedBlockingQueue<>();

        // ---- YE HAIN WORKERS ----
        // "slots" jitne workers. Har worker queue se ek kaam uthata hai, chalata hai, phir agla.
        ExecutorService workers = new ThreadPoolExecutor(
            slots, slots, 0L, TimeUnit.MILLISECONDS, queue);

        startTime = System.nanoTime();

        // 12:30 -> sab 10 bachon ne ek saath Run dabaya
        for (int i = 0; i < STUDENTS.length; i++) {
            final int id = i;
            String where = (i < slots)
                ? "seedha chalega"
                : "QUEUE me, position " + (i - slots + 1);
            log(pad(STUDENTS[i]) + " ne Run dabaya   -> " + where);

            workers.execute(() -> runCode(id));
        }
        System.out.println();

        workers.shutdown();
        workers.awaitTermination(5, TimeUnit.MINUTES);

        printSummary(slots);
    }

    /** Ek bache ka code chalana (simulation). */
    static void runCode(int id) {
        String name = STUDENTS[id];
        double waited = now();

        // Code chalne se pehle RAM lo
        int used = ramUsedMb.addAndGet(RAM_PER_RUN_MB);
        if (used > serverRamMb) {
            crash(name, used);
        }
        log(pad(name) + " ka code shuru     (queue me wait " + fmt(waited)
            + ")   RAM " + used + "/" + serverRamMb + " MB");

        try {
            Thread.sleep(RUN_TIME_MS); // yahan asli compiler javac + java chalata
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        ramUsedMb.addAndGet(-RAM_PER_RUN_MB);
        answerTime[id] = now();
        log(pad(name) + " ko answer mila    (total " + fmt(answerTime[id]) + ")");
    }

    static synchronized void crash(String name, int used) {
        System.out.println();
        System.out.println("  ##############################################################");
        System.out.println("  #  SERVER CRASH!  " + name + " ka code start hote hi RAM khatam.");
        System.out.println("  #  RAM chahiye " + used + " MB, server ke paas sirf " + serverRamMb + " MB.");
        System.out.println("  #  Linux ne processes kill kar diye (OOM killer).");
        System.out.println("  #  Kisi bhi bache ko answer nahi mila.");
        System.out.println("  #");
        System.out.println("  #  Sabak: hardware se zyada kaam ek saath mat chalao.");
        System.out.println("  #  Slots limit karo, baaki ko QUEUE me lagao.");
        System.out.println("  ##############################################################");
        System.exit(1);
    }

    static void printSummary(int slots) {
        double last = 0, sum = 0;
        for (double t : answerTime) { last = Math.max(last, t); sum += t; }

        System.out.println("\n---------------------- RESULT ----------------------");
        System.out.println(" Slots                 : " + slots);
        System.out.println(" Pehle bache ko answer : " + fmt(answerTime[0]));
        System.out.println(" Aakhri bache ko answer: " + fmt(last));
        System.out.println(" Average wait          : " + fmt(sum / answerTime.length));
        System.out.println(" Formula               : ceil(" + STUDENTS.length + " / " + slots + ") x "
            + RUN_TIME_MS / 1000 + "s = " + (int) Math.ceil((double) STUDENTS.length / slots) * RUN_TIME_MS / 1000 + "s");
        System.out.println("----------------------------------------------------");
    }

    // ---------- chhote helpers ----------
    static double now() { return (System.nanoTime() - startTime) / 1e9; }
    static String fmt(double s) { return String.format("%.1fs", s); }
    static String pad(String s) { return String.format("%-7s", s); }
    static synchronized void log(String msg) {
        System.out.println(String.format("[%5.1fs] ", now()) + msg);
    }
}
